import sys,json,base64,time
from pathlib import Path
P=Path(__file__).parent;sys.path.insert(0,str(P/'engine'))
from lab import load
from tree_edit import check
out=[]
for r in json.loads((P/'benchmark/results.json').read_text()):
 name=r['file'];data=(P/'benchmark/inputs'/name).read_bytes();ocr=name=='13-escaneo.pdf';t=time.perf_counter();a=load(name,data,ocr);elapsed=time.perf_counter()-t;b=load(name,data,ocr);check(a);titles=[n['title'] for n in a['output']['nodes']];out.append(dict(file=name,seconds=elapsed,deterministic=a==b,original_equal=base64.b64decode(a['original'])==data,fragments_equal=''.join(f['text'] for f in a['fragments'])==a['source'],found=sum(t in a['source'] for t in r['expected_tokens']),expected=len(r['expected_tokens']),headings_found=sum(h in titles for h in r['expected_headings']),headings_expected=len(r['expected_headings']),warnings=a['report']['warnings']))
(P/'results.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));print(len(out),sum(r['found'] for r in out),sum(r['headings_found'] for r in out),all(r['deterministic'] and r['original_equal'] and r['fragments_equal'] for r in out))
