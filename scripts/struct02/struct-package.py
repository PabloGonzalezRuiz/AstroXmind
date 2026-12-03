import argparse, base64, json, pathlib, subprocess, zipfile, hashlib, copy

parser=argparse.ArgumentParser(description='Generar una copia reversible del Directorio editorial')
for name in ['template','catalogue','source','output']:parser.add_argument(name,type=pathlib.Path)
args=parser.parse_args()
base,catalog,out=args.template,args.catalogue,args.output
source=json.loads(args.source.read_text(encoding='utf-8'))
if out.exists():raise FileExistsError(out)
def b64(b): return base64.b64encode(b).decode()
def encode(v): return json.dumps(v,ensure_ascii=False,separators=(',',':')).encode()
with zipfile.ZipFile(base) as original, zipfile.ZipFile(catalog) as assets:
    content = json.loads(original.read('content.json'))
    manifest = json.loads(original.read('manifest.json'))
    catalogue = json.loads(assets.read('catalogo.json'))
    images = {m['archivo']: b64(assets.read(m['archivo'])) for m in catalogue['marcadores']}
    resources = {n:b64(original.read(n)) for n in original.namelist() if n.startswith('resources/') and not n.endswith('/')}
    payload = dict(content=content,source=source,catalogue=catalogue,catalogImages=images,resources=resources)
    result = json.loads(subprocess.run(['node',str(pathlib.Path(__file__).with_name('struct-runner.mjs'))],input=encode(payload),capture_output=True,check=True).stdout)
    assert result['recovered']==source
    new_resources = {n:base64.b64decode(b) for n,b in result['resources'].items() if n not in resources}
    for n in new_resources: manifest['file-entries'][n] = {}
    replacements = {'content.json':encode(result['content']),'manifest.json':encode(manifest)}
    with zipfile.ZipFile(out,'x') as archive:
        archive.comment=original.comment
        for info in original.infolist():archive.writestr(copy.copy(info),replacements.get(info.filename,original.read(info)))
        template=next(i for i in original.infolist() if i.filename.startswith('resources/') and i.filename.endswith('.png'))
        for name,data in sorted(new_resources.items()):
            i=zipfile.ZipInfo(name,template.date_time);i.compress_type=template.compress_type;i.create_system=template.create_system;i.external_attr=template.external_attr
            archive.writestr(i,data)
    with zipfile.ZipFile(out) as archive:
        assert archive.testzip() is None
        for info in original.infolist():
            assert archive.getinfo(info.filename).compress_type==info.compress_type
            if info.filename not in replacements:assert original.read(info)==archive.read(info.filename)
        final=json.loads(archive.read('content.json'))
        assert final==result['content']
        index,=[i for i,s in enumerate(content) if s['title']=='01.Convocatoria']
        assert all(final[i]==content[i] for i in range(len(content)) if i!=index)
        assert len({m['id'] for g in final[index]['customMarkerGroups'] for m in g['markers']})==len(catalogue['marcadores'])
        assert set(archive.namelist())==set(original.namelist())|set(new_resources)
        for name,data in new_resources.items(): assert archive.read(name)==data
    print(f"{source['verificacion']['documentos']} documentos recuperados exactamente; {len(catalogue['marcadores'])} definiciones; {len(content)-1} hojas ajenas intactas; recursos nuevos:",len(new_resources))
    print(out.resolve(),out.stat().st_size,hashlib.sha256(out.read_bytes()).hexdigest())
