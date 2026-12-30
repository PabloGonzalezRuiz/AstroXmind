import base64, hashlib
from uuid import uuid4
from lab import load,export,DEST
from rep import presentation
from tree_edit import check

def item(name,data,destination='root',ocr=False,language='spa'):
    if destination not in DEST: raise ValueError('Destino inválido')
    return dict(id=uuid4().hex,destination=destination,session=load(name,data,ocr,language),original_sha256=hashlib.sha256(data).hexdigest())

def preview(session,node_id):
    check(session)
    n=next(n for n in session['output']['nodes'] if n['id']==node_id)
    fragments={f['id']:f['text'] for f in session['fragments']}
    return dict(title=n['title'],representation=n['representation'],text=''.join(fragments[f] for f in n['fragments']),icons=presentation(n,session['visual'][node_id]))

def plan(items):
    if not items: raise ValueError('Lote vacío')
    ids=set(); documents=[]; warnings=[]
    for i in items:
        k=i['id']
        if not isinstance(k,str) or not k or k in ids: raise ValueError('Identidad de documento inválida')
        ids.add(k); s=i['session']; raw=base64.b64decode(s['original'],validate=True)
        if hashlib.sha256(raw).hexdigest()!=i['original_sha256']: raise ValueError('Original alterado')
        d=export(s,i['destination']); documents.append(dict(document_id=k,original_sha256=i['original_sha256'],**d))
        warnings.extend(dict(document_id=k,node_id=n['id']) for n in s['output']['nodes'] if n['review'] or s['visual'][n['id']]['visual_review'])
    return dict(version='batch-1',identity_scope='document_id + node_id',documents=documents,review_pending=warnings)
