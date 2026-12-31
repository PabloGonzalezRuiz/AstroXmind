"""Conservative page-boundary splitter; never infer a collection from chapters."""
import fitz, re, hashlib, json, argparse
from pathlib import Path

def boundaries(doc):
    marks=[]
    for level,title,page in doc.get_toc():
        m=re.match(r'^§\s*(\d+)\.\s*(.+)',title)
        if level==1 and m: marks.append((int(m[1]),title,page))
    if len(marks)<2: raise ValueError('No confirmed collection markers')
    if [m[0] for m in marks]!=list(range(1,len(marks)+1)): raise ValueError('Nonconsecutive markers')
    starts=[m[2] for m in marks]
    if starts!=sorted(set(starts)) or not 1<=starts[0]<=starts[-1]<=len(doc): raise ValueError('Ambiguous page boundaries')
    for number,title,page in marks:
        if not re.search(r'^§\s*'+str(number)+r'\s*$',doc[page-1].get_text(),re.M): raise ValueError(f'Unconfirmed marker {number}')
    spans=[dict(id=0,title='Material preliminar',first=1,last=starts[0]-1)] if starts[0]>1 else []
    spans += [dict(id=n,title=t,first=p,last=q-1) for (n,t,p),q in zip(marks,starts[1:]+[len(doc)+1])]
    if [p for s in spans for p in range(s['first'],s['last']+1)]!=list(range(1,len(doc)+1)): raise ValueError('Coverage mismatch')
    return spans

def split(source,out):
    out=Path(out);out.mkdir(parents=True,exist_ok=True)
    with fitz.open(source) as doc:
        spans=boundaries(doc);toc=doc.get_toc()
        for s in spans:
            a,b=s['first'],s['last']; name=f"{s['id']:02}.pdf"
            with fitz.open() as part:
                part.insert_pdf(doc,from_page=a-1,to_page=b-1)
                local=[[l,t,p-a+1] for l,t,p in toc if a<=p<=b]
                if local and local[0][0]==1:part.set_toc(local)
                part.save(out/name,garbage=4,deflate=True)
            with fitz.open(out/name) as part:
                s['text_equal']=all(part[i].get_text()==doc[a-1+i].get_text() for i in range(len(part))) and len(part)==b-a+1
            if not s['text_equal']:raise ValueError('Split text mismatch')
            s['file']=name
        result=dict(source_sha256=hashlib.sha256(Path(source).read_bytes()).hexdigest(),pages=len(doc),spans=spans)
    (out/'manifest.json').write_text(json.dumps(result,ensure_ascii=False,indent=2));return result

def batch(out,start,count=5):
    from lab import load
    from tree_edit import check
    out=Path(out); m=json.loads((out/'manifest.json').read_text()); results=[]
    for s in [s for s in m['spans'] if s['id']>=start][:count]:
        try:
            x=load(s['file'],(out/s['file']).read_bytes());check(x)
            (out/f"{s['id']:02}.md").write_text(x['source']); results.append(dict(id=s['id'],status='ok',nodes=len(x['output']['nodes']),articles=sum(n['kind']=='article' for n in x['output']['nodes']),warnings=x['report']['warnings']))
        except Exception as e:results.append(dict(id=s['id'],status='error',error=str(e)))
    (out/f'batch-{start:02}.json').write_text(json.dumps(results,ensure_ascii=False,indent=2));return results
if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('source');p.add_argument('out');p.add_argument('--batch',type=int);a=p.parse_args();print(batch(a.out,a.batch) if a.batch is not None else split(a.source,a.out))
