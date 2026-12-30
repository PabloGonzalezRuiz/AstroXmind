import json,hashlib,sys,os
from pathlib import Path
from concurrent.futures import ProcessPoolExecutor
P=Path(__file__).resolve().parent
sys.path.insert(0,str(P/'engine'))
from lab import load
from tree_edit import check
base=json.loads((P/'baseline-collection.json').read_text())
def work(k):
 a=load(k+'.pdf',(Path(os.environ.get('TAI_SPLIT_DIR','/mnt/data/DOC-COLLECTION-01'))/(k+'.pdf')).read_bytes());check(a)
 h=[hashlib.sha256(a['source'].encode()).hexdigest(),hashlib.sha256(json.dumps(a['output'],sort_keys=True).encode()).hexdigest()];return k,h
if __name__=='__main__':
 out={}; target=P/'collection-verified.json'
 if target.exists(): out=json.loads(target.read_text())
 with ProcessPoolExecutor(max_workers=4) as pool:
  for k,h in pool.map(work,[k for k in base if k not in out]):
   out[k]=h;target.write_text(json.dumps(out,indent=2));print(k,h==base[k],flush=True)
 print('verified',len(out),'equal',sum(out[k]==base[k] for k in out),flush=True)
