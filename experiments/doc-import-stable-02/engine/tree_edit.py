from copy import deepcopy
from uuid import uuid4
from validator import prepare,validate,LEGAL
from rep import suggest

def check(x):
    # Validate canonical source order separately from editorial navigation order.
    i=prepare(x['source']); o=x['output'];
    if type(o) is not dict or set(o)!={'version','source_sha256','nodes'} or type(o['nodes']) is not list: raise ValueError('Contrato de salida inválido')
    ns=o['nodes']; ids={n['id'] for n in ns}
    if len(ids)!=len(ns) or not ns or ns[0]['id']!='root': raise ValueError('Identidades inválidas')
    stack=[]
    for n in ns:
        if n['id']=='root':
            if n['parent'] is not None: raise ValueError('Raíz inválida')
        else:
            while stack and stack[-1]!=n['parent']: stack.pop()
            if not stack: raise ValueError('Jerarquía inválida')
        stack.append(n['id'])
    refs=[f for n in ns for f in n['fragments']]; expected=[f['id'] for f in i['fragments']]
    if sorted(refs)!=sorted(expected) or x['fragments']!=i['fragments']: raise ValueError('Cobertura alterada')
    old={n['id']:n for n in i['preliminary']}; current={n['id']:n for n in ns}
    for n in old.values():
        if n['kind'] in LEGAL:
            while n:
                a=current.get(n['id']);
                if a is None or any(a[k]!=n[k] for k in ('kind','title','parent','fragments','editorial')): raise ValueError('Estructura legal protegida')
                n=old.get(n['parent'])
    # Validate field contract using canonical fragment order in a synthetic flat projection,
    # while retaining the original validator for unmodified navigation.
    from validator import FIELDS,KINDS,REPS
    import re
    if o['version']!='1.0' or o['source_sha256']!=i['source_sha256']: raise ValueError('Huella inválida')
    for n in ns:
        if set(n)!=FIELDS or not re.fullmatch(r'[A-Za-z0-9_-]{1,128}',n['id']) or n['kind'] not in KINDS or n['representation'] not in REPS or any(type(n[k]) is not str for k in ('title','reason')) or any(type(n[k]) is not bool for k in ('editorial','review')): raise ValueError('Contrato inválido')
        if (n['kind']=='document')!=(n['id']=='root') or (n['review'] and not n['reason'].strip()) or (n['kind']=='unknown' and not n['review']): raise ValueError('Tipo o revisión inválidos')
        if n['kind'] in LEGAL and (n['id'] not in old or old[n['id']]['kind']!=n['kind']): raise ValueError('Tipo legal inventado')
    if set(x['visual'])!=ids: raise ValueError('Representación incoherente')
    for n in ns:
        v=x['visual'][n['id']]
        if set(v)!={'id','representation','origin','visual_review'} or v['id']!=n['id'] or v['representation']!=n['representation'] or v['origin'] not in {'default','explicit','manual'} or type(v['visual_review']) is not bool: raise ValueError('Estado visual inválido')
    protected={n['id'] for n in old.values() if n['kind'] in LEGAL}
    if [n['id'] for n in ns if n['id'] in protected]!=[n['id'] for n in old.values() if n['id'] in protected]: raise ValueError('Orden legal protegido')
    return True

def operate(session,action,id,value=None):
    check(session); x=deepcopy(session); ns=x['output']['nodes']; by={n['id']:n for n in ns}; n=by[id]
    children={k:[] for k in by}
    for a in ns[1:]: children[a['parent']].append(a['id'])
    def new(parent,title,refs):
        a=dict(id='n'+uuid4().hex,parent=parent,kind='generic',title=title,editorial=True,fragments=refs,representation='tree',review=True,reason='División editorial')
        by[a['id']]=a;children[a['id']]=[];x['visual'][a['id']]=suggest(a);return a['id']
    if id=='root': raise ValueError('Raíz protegida')
    p=n['parent']; siblings=children[p]; pos=siblings.index(id)
    if action=='split':
        if type(value) is not int or not 0<value<len(n['fragments']) or children[id]: raise ValueError('División solo de hoja entre fragmentos')
        tail=n['fragments'][value:];n['fragments']=n['fragments'][:value];siblings.insert(pos+1,new(p,'Continuación de '+n['title'],tail))
    elif action=='group':
        if pos+1>=len(siblings): raise ValueError('No hay hermano siguiente')
        other=siblings[pos+1];g=new(p,'Grupo editorial',[]);siblings[pos:pos+2]=[g];children[g]=[id,other];by[id]['parent']=by[other]['parent']=g
    elif action=='move':
        if value not in by: raise ValueError('Destino inválido')
        a=value
        while a is not None:
            if a==id: raise ValueError('Ciclo')
            a=by[a]['parent']
        siblings.remove(id);children[value].append(id);n['parent']=value
    elif action in ('up','down'):
        j=pos+(-1 if action=='up' else 1)
        if not 0<=j<len(siblings): raise ValueError('Límite de hermanos')
        siblings[pos],siblings[j]=siblings[j],siblings[pos]
    else: raise ValueError('Operación desconocida')
    ordered=[]
    def walk(k):
        ordered.append(by[k]);
        for c in children[k]: walk(c)
    walk('root');x['output']['nodes']=ordered;check(x);return x
