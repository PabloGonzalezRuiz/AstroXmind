#!/usr/bin/env python3
"""Read-only native XMind alignment. Offsets refer to whitespace-normalized legal text."""
import argparse, hashlib, json, re, zipfile
from pathlib import Path
def norm(s): return ' '.join(s.split())
def approximate(s): return re.sub(r'[^\w\s]', '', norm(s).casefold())
def align(node, source, parent=None, depth=0):
    title=node.get('title','')
    q=norm(title)
    matches=list(re.finditer(r'(?<!\w)'+re.escape(q)+r'(?!\w)',source)) if q else []
    kind='exact' if len(matches)==1 else 'ambiguous' if matches else 'approximate' if q and approximate(q) and approximate(q) in approximate(source) else 'unmatched'
    yield dict(id=node.get('id'),parent=parent,depth=depth,title=title,kind=kind,span=list(matches[0].span()) if kind=='exact' else None,numbering=[x.get('content') for x in node.get('extensions',[]) if x.get('provider')=='org.xmind.ui.numbering'],lineBreaks=title.count('\n'))
    for child in node.get('children',{}).get('attached',[]): yield from align(child,source,node.get('id'),depth+1)
def articles(node,inside=False):
    title=norm(node.get('title',''))
    inside=inside or title=='ARTICULOS'
    m=re.match(r'^Art\.\s*(\d+)\b',title)
    if inside and m: yield int(m[1]),node; return
    for child in node.get('children',{}).get('attached',[]): yield from articles(child,inside)
def main():
    p=argparse.ArgumentParser();p.add_argument('xmind');p.add_argument('source_dir');p.add_argument('--sheet-id',required=True);p.add_argument('--output',required=True);a=p.parse_args()
    raw=Path(a.xmind).read_bytes()
    with zipfile.ZipFile(a.xmind) as z: sheets=json.loads(z.read('content.json'))
    sheet=next(s for s in sheets if s['id']==a.sheet_id)
    records=[]
    for n,node in articles(sheet['rootTopic']):
        paths=list(Path(a.source_dir).glob(f'*-articulo-{n:03d}.md*'))
        if len(paths)!=1: continue
        text=paths[0].read_text(encoding='utf-8')
        m=re.search(r'^## Texto legal consolidado \(BOE\)\s*\n([\s\S]*?)(?=^## |\Z)',text,re.M)
        if not m: continue
        source=norm(re.sub(r'^Artículo '+str(n)+r'\s*\n\s*\n','',m[1].strip()))
        nodes=list(align(node,source))
        records.append(dict(article=n,split='evaluation' if n%5==0 else 'development',sourceFile=paths[0].name,sourceHash=hashlib.sha256(source.encode()).hexdigest(),nodes=nodes))
    Path(a.output).write_text(json.dumps(dict(xmindHash=hashlib.sha256(raw).hexdigest(),sheetId=a.sheet_id,records=records),ensure_ascii=False,indent=2),encoding='utf-8')
if __name__=='__main__': main()
