import hashlib,re,json,sys
from structure import build
KINDS=set('document title chapter section subsection article disposition annex part heading generic unknown'.split())
REPS={'tree','treetable','matrix'}
LEGAL={'title','chapter','section','subsection','article','disposition'}
FIELDS=set('id parent kind title editorial fragments representation review reason'.split())
def prepare(s):
    tree=build(s); fragments=[]; nodes=[]
    for n in tree['nodes']:
        refs=[]; a=n['start']; chunk=s[a:n['own_end']]
        for m in re.finditer(r'.+?(?:\n\s*\n|\Z)',chunk,re.S):
            fid=f'f{len(fragments)+1:06d}'; fragments.append(dict(id=fid,start=a+m.start(),end=a+m.end(),text=m.group())); refs.append(fid)
        k=n['kind']; review=k=='heading' and n['level']!=1
        nodes.append(dict(id=n['id'],parent=n['parent'],kind=k,title=n['title'],editorial=False,fragments=refs,representation='treetable' if k in ('article','disposition') else 'tree',review=review,reason='Revisar tipo lógico genérico' if review else ''))
    if ''.join(f['text'] for f in fragments)!=s: raise ValueError('fragment coverage')
    return dict(version='1.0',source_sha256=tree['source_sha256'],fragments=fragments,preliminary=nodes)
def require(condition,reason):
    if not condition: raise ValueError(reason)
def validate(source,inp,out):
    require(inp==prepare(source),'Entrada alterada o no canónica')
    require(type(out) is dict and set(out)=={'version','source_sha256','nodes'},'Campos de salida')
    require(out['version']=='1.0' and out['source_sha256']==hashlib.sha256(source.encode()).hexdigest(),'Versión o huella')
    ns=out['nodes']; require(type(ns) is list and bool(ns),'Nodos')
    seen={}; stack=[]; refs=[]
    for i,n in enumerate(ns):
        require(type(n) is dict and set(n)==FIELDS,'Campos de nodo')
        require(type(n['id']) is str and bool(re.fullmatch(r'[A-Za-z0-9_-]{1,128}',n['id'])) and n['id'] not in seen,'ID')
        for k in ('kind','title','representation','reason'): require(type(n[k]) is str,k)
        require(n['kind'] in KINDS and n['representation'] in REPS,'Catálogo')
        require(type(n['review']) is bool and type(n['editorial']) is bool,'Booleanos')
        require(not n['review'] or bool(n['reason'].strip()),'Motivo de revisión')
        require(n['kind']!='unknown' or n['review'],'Tipo indeterminado sin revisión')
        require(type(n['fragments']) is list and all(type(f) is str for f in n['fragments']),'Referencias')
        if i==0: require(n['id']=='root' and n['parent'] is None and n['kind']=='document','Raíz')
        else:
            require(type(n['parent']) is str and n['kind']!='document','Raíz adicional o padre inválido')
            while stack and stack[-1]!=n['parent']: stack.pop()
            require(bool(stack),'Padre o preorden')
        seen[n['id']]=n; stack.append(n['id']); refs.extend(n['fragments'])
    require(refs==[f['id'] for f in inp['fragments']],'Cobertura u orden')
    old={n['id']:n for n in inp['preliminary']}
    for n in old.values():
        if n['kind'] not in LEGAL: continue
        while n:
            a=seen.get(n['id']); require(a is not None and all(a[k]==n[k] for k in ('kind','title','parent','fragments','editorial')),'Estructura explícita alterada')
            n=old.get(n['parent'])
    for n in ns:
        if n['kind'] in LEGAL: require(n['id'] in old and old[n['id']]['kind']==n['kind'],'Categoría legal inventada')
    return True
if __name__=='__main__':
    from pathlib import Path
    s=Path(sys.argv[1]).read_bytes().decode(); i=prepare(s); o=json.loads(Path(sys.argv[2]).read_text()); validate(s,i,o); print('OK')
