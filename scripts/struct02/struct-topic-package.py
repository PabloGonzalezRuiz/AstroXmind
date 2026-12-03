"""Experimental STRUCT-02 packaging with explicit marker samples.

No input is modified. The supplied saved directory must have been reconciled
against its original editorial tree before invoking this tool.
"""
import argparse, copy, hashlib, json, pathlib, re, tempfile, uuid, zipfile

def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':')).encode('utf-8')

def identity(value):
    return str(uuid.uuid5(uuid.NAMESPACE_URL, 'AstroXmind/STRUCT02/' + value))

def walk(topic):
    yield topic
    for child in topic.get('children', {}).get('attached', []):
        yield from walk(child)

def get_sheet(sheets, title):
    result, = [s for s in sheets if s['title'] == title]
    return result

def sample_sheet(template, groups, catalogue):
    by_hash = {m['sha256']: m for m in catalogue['marcadores']}
    by_group = {}
    for group in groups:
        for marker in group['markers']:
            sha = pathlib.PurePosixPath(marker['resource']).stem
            m = by_hash[sha]
            by_group.setdefault(m['grupo'], []).append({
                'id': identity('sample/' + m['clave']), 'title': m['nombre'],
                'titleUnedited': False, 'markers': [{'markerId': marker['id']}],
                'notes': {'plain': {'content': m['clave']}},
            })
    root_id = identity('samples/root')
    sheet = copy.deepcopy(template)
    sheet.update(id=identity('samples/sheet'), revisionId=identity('samples/revision'), title='95.Catálogo',
                 arrangeableLayerOrder=[root_id], customMarkerGroups=copy.deepcopy(groups))
    sheet['rootTopic'] = {'id': root_id, 'class': 'topic', 'title': 'Catálogo de marcadores · muestras',
                          'titleUnedited':False, 'structureClass':'org.xmind.ui.tree.branch-aligned.left',
                          'notes':{'plain':{'content':'Hoja técnica: no forma parte del temario. Cada icono está asignado a una muestra para conservarlo al guardar.'}},
                          'children':{'attached':[{'id':identity('sample-group/'+g), 'title':g, 'titleUnedited':False,
                            'children':{'attached':children}} for g,children in by_group.items()]}}
    return sheet

def write_map(out, base, full, sheets, active, groups):
    if out.exists(): raise FileExistsError(out)
    manifest = json.loads(base.read('manifest.json'))
    metadata = json.loads(base.read('metadata.json')); metadata['activeSheetId'] = active
    resources = {}
    for group in groups:
        for marker in group['markers']:
            name = marker['resource'].removeprefix('xap:')
            data = full.read(name)
            if hashlib.sha256(data).hexdigest() != pathlib.PurePosixPath(name).stem:
                raise ValueError('Recurso de marcador inválido')
            if name in base.namelist():
                assert base.read(name) == data
            else:
                resources[name] = data
                manifest['file-entries'][name] = {}
    changes = {'content.json':encode(sheets),'manifest.json':encode(manifest),'metadata.json':encode(metadata)}
    with zipfile.ZipFile(out,'x') as result:
        result.comment = base.comment
        for item in base.infolist():
            result.writestr(copy.copy(item), changes.get(item.filename,base.read(item.filename)))
        for name,data in sorted(resources.items()):
            result.writestr(copy.copy(full.getinfo(name)),data)
    with zipfile.ZipFile(out) as result:
        assert result.testzip() is None
        assert json.loads(result.read('content.json')) == sheets
        assert json.loads(result.read('metadata.json'))['activeSheetId'] == active
        assert set(result.namelist()) == set(base.namelist()) | set(resources)
        for name in base.namelist():
            if name not in changes: assert result.read(name)==base.read(name)
        for name,data in resources.items(): assert result.read(name)==data
    return len(resources)

def main():
    ap=argparse.ArgumentParser()
    for arg in ['saved','full','catalogue','directory_output','topic_output']:ap.add_argument(arg,type=pathlib.Path)
    ap.add_argument('--batch',type=pathlib.Path)
    args=ap.parse_args()
    with zipfile.ZipFile(args.saved) as base, zipfile.ZipFile(args.full) as full, zipfile.ZipFile(args.catalogue) as cat:
        content=json.loads(base.read('content.json'))
        original=json.loads(full.read('content.json'))
        catalogue=json.loads(cat.read('catalogo.json'))
        groups=get_sheet(original,'01.Convocatoria')['customMarkerGroups']
        conv=get_sheet(content,'01.Convocatoria')
        template=get_sheet(content,'00.Directorio')
        samples=sample_sheet(template,groups,catalogue)
        assignments={m['markerId'] for t in walk(samples['rootTopic']) for m in t.get('markers',[])}
        definitions={m['id'] for g in groups for m in g['markers']}
        assert assignments==definitions and len(definitions)==len(catalogue['marcadores'])==42
        # Keep the entire saved directory unchanged and append the independent sample sheet.
        added=write_map(args.directory_output,base,full,[*content,samples],conv['id'],groups)
        print('Directorio:',len(list(walk(conv['rootTopic']))),'nodos,',len(definitions),'muestras,',added,'recursos recuperados')
        # Pilot: first topic, original absolute level and IDs, retain configuration sheets.
        aux=[s for s in content if s['title'].startswith(('90.','91.','92.','93.','94.'))]
        topics=[t for b in conv['rootTopic']['children']['attached'] for t in b['children']['attached']]
        topic=topics[0]
        def export_topic(topic,output):
            theme_sheet=copy.deepcopy(conv)
            theme_sheet.update(id=identity('topic-sheet/'+topic['id']),revisionId=identity('topic-revision/'+topic['id']),
                title='01.Tema',rootTopic=copy.deepcopy(topic),arrangeableLayerOrder=[topic['id']])
            theme_sheet['rootTopic']['class']='topic'
            result=[theme_sheet,*aux,samples]
            write_map(output,base,full,result,theme_sheet['id'],groups)
            recovered=copy.deepcopy(theme_sheet['rootTopic'])
            if 'class' not in topic:recovered.pop('class',None)
            assert recovered==topic
            ids=[t['id'] for s in result for t in walk(s['rootTopic'])]
            assert len(ids)==len(set(ids))
        export_topic(topic,args.topic_output)
        print('Tema piloto:',topic['title'],len(list(walk(topic))),'nodos editoriales,',len(aux),'hojas auxiliares y catálogo')
        if args.batch:
            seen=set(); index=[]
            with tempfile.TemporaryDirectory() as tmp, zipfile.ZipFile(args.batch,'x',compression=zipfile.ZIP_DEFLATED) as batch:
                for t in topics:
                    note=json.loads(t['notes']['plain']['content'].split('\n',1)[1]); code=note['originalCode']
                    if not re.fullmatch(r'BLQ\.[IVX]+\.TM\.\d+',code):raise ValueError('Código inesperado')
                    block,number=code.rsplit('.TM.',1)
                    name=f'{block}/TM.{number}.xmind'
                    file=pathlib.Path(tmp)/f'{code}.xmind';export_topic(t,file)
                    ids={n['id'] for n in walk(t)}
                    assert not seen.intersection(ids);seen.update(ids)
                    index.append({'codigo':code,'titulo':t['title'],'archivo':name,'id':t['id'],'nodos':len(ids),'sha256':hashlib.sha256(file.read_bytes()).hexdigest()})
                    batch.write(file,name)
                batch.writestr('indice.json',encode(index))
            with zipfile.ZipFile(args.batch) as batch:
                assert batch.testzip() is None and len(batch.namelist())==len(topics)+1
            print('Lote:',len(index),'temas,',len(seen),'nodos editoriales únicos')

if __name__=='__main__':main()
