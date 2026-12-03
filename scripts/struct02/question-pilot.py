"""Piloto reversible pregunta↔fragmento sobre una copia XMind validada.

La entrada es un registro neutral JSON, no un banco de preguntas definitivo.
No modifica el archivo de entrada ni promueve material a definitivo.
"""
import argparse, copy, hashlib, json, pathlib, uuid, zipfile

def encode(v):return json.dumps(v,ensure_ascii=False,separators=(',',':')).encode('utf-8')
def uid(key):return str(uuid.uuid5(uuid.NAMESPACE_URL,'AstroXmind/question-pilot/'+key))
def walk(t):
    yield t
    for children in t.get('children',{}).values():
        if isinstance(children,list):
            for c in children:yield from walk(c)
def one(values):
    result,=values;return result
def get_sheet(sheets,title):return one(s for s in sheets if s['title']==title)
def plain(text):return {'plain':{'content':text}}
def payload_note(kind,data):return plain('AstroXmind · '+kind+' v1\n'+encode(data).decode())
def payload_read(topic):return json.loads(topic['notes']['plain']['content'].split('\n',1)[1])
def link(topic):return 'xmind:#'+topic

def build(sheets,record):
    sheets=copy.deepcopy(sheets)
    q=record['question'];f=record['fragment']
    options=q['options'];keys=[o['id'] for o in options]
    if len(keys)!=len(set(keys)) or not q['correct'] or not set(q['correct'])<=set(keys):raise ValueError('Opciones incorrectas')
    if f['state']!='EN_REVISION' or f['representation']!='TreeTable':raise ValueError('Alcance del piloto: fragmento pendiente, TreeTable')
    theme=get_sheet(sheets,'01.Tema');sample=get_sheet(sheets,'95.Catálogo')
    groups=sample['customMarkerGroups'];markers={m['name']:m for g in groups for m in g['markers']}
    styles={n['title']:n['style']['properties'] for n in get_sheet(sheets,'91.Estilos')['rootTopic']['children']['attached'] if 'style' in n}
    def node(key,title,children=(),style=None,marks=(),**kwargs):
        n={'id':uid(key),'title':title,'titleUnedited':False,**kwargs}
        if children:n['children']={'attached':list(children)}
        if style:n['style']={'id':uid('style/'+key),'properties':copy.deepcopy(styles[style])}
        if marks:n['markers']=[{'markerId':markers[m]['id']} for m in marks]
        return n
    def assign_defs(sheet,needed):
        existing={m['id'] for g in sheet.get('customMarkerGroups',[]) for m in g['markers']}
        wanted={markers[m]['id'] for m in needed}-existing
        for g in groups:
            selected=[copy.deepcopy(m) for m in g['markers'] if m['id'] in wanted]
            if selected:
                previous=next((x for x in sheet.setdefault('customMarkerGroups',[]) if x['id']==g['id']),None)
                if previous is None:sheet['customMarkerGroups'].append({**copy.deepcopy(g),'markers':selected})
                else:previous['markers'].extend(selected)
    target=one(t for t in walk(theme['rootTopic']) if t['id']==f['targetTopicId'])
    if target['title']!=f['targetTitle']:raise ValueError('Título de destino no coincide')
    qkey='q/'+q['id'];fkey='f/'+f['id']
    fragment=node(fkey,f['title'],[node(fkey+'/row/'+str(i),r['article'],[node(fkey+'/row/'+str(i)+'/right',r['right'],style='F00'),node(fkey+'/row/'+str(i)+'/section',r['section'],style='F04')],style='F03') for i,r in enumerate(f['rows'])],style='F02',marks=['Contenido','Tabla árbol','En revisión'],structureClass='org.xmind.ui.treetable.toptitle',href=link(uid(qkey)),notes=payload_note('fragmento',{'fragment':f,'questionId':q['id']}))
    target.setdefault('children',{}).setdefault('attached',[]).append(fragment)
    assign_defs(theme,['Contenido','Tabla árbol','En revisión'])
    solution=node(qkey+'/solution','Solución y explicación',[node(qkey+'/correct','Respuesta: '+', '.join(a.upper() for a in q['correct']),style='F04'),node(qkey+'/explanation',q['explanation'],style='F00'),node(qkey+'/official','Plantilla definitiva del INAP',href=q['source']['officialAnswer']),node(qkey+'/law','Fuente normativa · BOE',href=f['source'])],style='F03',branch='folded')
    question=node(qkey,q['wording'],[node(qkey+'/option/'+o['id'],o['id'].upper()+') '+o['text'],style='F00') for o in options]+[solution],style='F03',marks=['Pregunta'],labels=[q['displayId']],href=link(fragment['id']),notes=payload_note('pregunta',{'question':q,'fragmentId':f['id'],'targetTopicId':f['targetTopicId']}))
    question_root=node('qs/root/'+q['id'],'Preguntas históricas',[question],style='F01',structureClass='org.xmind.ui.tree.branch-aligned.left',**{'class':'topic'})
    question_sheet=copy.deepcopy(theme)
    question_sheet.update(id=uid('qs/sheet/'+q['id']),revisionId=uid('qs/revision/'+q['id']),title='02.Preguntas',rootTopic=question_root,arrangeableLayerOrder=[question_root['id']],customMarkerGroups=[])
    assign_defs(question_sheet,['Pregunta'])
    sheets.insert(sheets.index(theme)+1,question_sheet)
    return sheets,question_sheet['id']

def recover(sheets,record):
    q=record['question'];f=record['fragment'];theme=get_sheet(sheets,'01.Tema');qs=get_sheet(sheets,'02.Preguntas')
    fragment=one(t for t in walk(theme['rootTopic']) if t['id']==uid('f/'+f['id']))
    question=one(t for t in walk(qs['rootTopic']) if t['id']==uid('q/'+q['id']))
    fq,pq=payload_read(fragment),payload_read(question)
    assert fq['questionId']==q['id'] and pq['fragmentId']==f['id'] and pq['targetTopicId']==f['targetTopicId']
    assert fragment['href']==link(question['id']) and question['href']==link(fragment['id'])
    assert question['title']==pq['question']['wording'] and fragment['title']==fq['fragment']['title']
    assert [t['title'] for t in question['children']['attached'][:-1]]==[o['id'].upper()+') '+o['text'] for o in pq['question']['options']]
    sol=question['children']['attached'][-1];assert sol['branch']=='folded'
    assert sol['children']['attached'][0]['title']=='Respuesta: '+', '.join(a.upper() for a in pq['question']['correct'])
    assert sol['children']['attached'][1]['title']==pq['question']['explanation']
    assert [{'article':r['title'],'right':r['children']['attached'][0]['title'],'section':r['children']['attached'][1]['title']} for r in fragment['children']['attached']]==fq['fragment']['rows']
    return {'schemaVersion':1,'question':pq['question'],'fragment':fq['fragment']}

def main():
    ap=argparse.ArgumentParser()
    for arg in ['template','record','output']:ap.add_argument(arg,type=pathlib.Path)
    args=ap.parse_args();record=json.loads(args.record.read_text(encoding='utf-8'))
    with zipfile.ZipFile(args.template) as base:
        original=json.loads(base.read('content.json'));sheets,active=build(original,record)
        assert recover(sheets,record)==record
        # Original sheets are untouched except the single target's extra child and marker definitions.
        restored=copy.deepcopy(get_sheet(sheets,'01.Tema'))
        target=one(t for t in walk(restored['rootTopic']) if t['id']==record['fragment']['targetTopicId']);target['children']['attached'].pop()
        if not target['children']['attached']:target['children'].pop('attached')
        if not target['children']:target.pop('children')
        restored['customMarkerGroups']=get_sheet(original,'01.Tema')['customMarkerGroups']
        assert restored==get_sheet(original,'01.Tema')
        assert all(get_sheet(sheets,s['title'])==s for s in original if s['title']!='01.Tema')
        ids=[t['id'] for s in sheets for t in walk(s['rootTopic'])];assert len(ids)==len(set(ids))
        # Every marker assignment in the new/changed sheets must resolve locally.
        for title in ['01.Tema','02.Preguntas']:
            s=get_sheet(sheets,title);defs={m['id']:m for g in s['customMarkerGroups'] for m in g['markers']}
            for n in walk(s['rootTopic']):
                for m in n.get('markers',[]):
                    resource=defs[m['markerId']]['resource'].removeprefix('xap:');assert hashlib.sha256(base.read(resource)).hexdigest()==pathlib.PurePosixPath(resource).stem
        metadata=json.loads(base.read('metadata.json'));metadata['activeSheetId']=active
        changes={'content.json':encode(sheets),'metadata.json':encode(metadata)}
        with zipfile.ZipFile(args.output,'x') as out:
            out.comment=base.comment
            for i in base.infolist():out.writestr(copy.copy(i),changes.get(i.filename,base.read(i.filename)))
        with zipfile.ZipFile(args.output) as out:
            assert out.testzip() is None and set(out.namelist())==set(base.namelist())
            assert all(out.read(n)==base.read(n) for n in base.namelist() if n not in changes)
            assert recover(json.loads(out.read('content.json')),record)==record
        print('Relectura exacta del registro; enlaces recíprocos resueltos; 6 nodos editoriales existentes conservados; 8 hojas; solución plegada.')

if __name__=='__main__':main()
