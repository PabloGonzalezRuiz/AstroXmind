"""Opt-in local OCR for pages without native text. Never replaces digital text."""
import csv, io, subprocess, tempfile
from pathlib import Path

def recognize(page, language='spa', dpi=300):
    with tempfile.TemporaryDirectory() as tmp:
        image=Path(tmp)/'page.png'
        page.get_pixmap(dpi=dpi,alpha=False).save(image)
        result=subprocess.run(['tesseract',str(image),'stdout','-l',language,'--dpi',str(dpi),'tsv'],capture_output=True,text=True,encoding='utf-8',timeout=90,check=True)
    groups={}; words=[]
    for r in csv.DictReader(io.StringIO(result.stdout),delimiter='\t'):
        if r['level']!='5' or not r['text'].strip():continue
        x,y,w,h=(int(r[k]) for k in ('left','top','width','height'))
        box=tuple(round(v*72/dpi,3) for v in (x,y,x+w,y+h))
        word=dict(text=r['text'],confidence=float(r['conf']),bbox=box)
        words.append(word); groups.setdefault(tuple(r[k] for k in ('block_num','par_num','line_num')),[]).append(word)
    lines=[]
    for group in groups.values():
        bbox=tuple(f(w['bbox'][i] for w in group) for i,f in enumerate((min,min,max,max)))
        lines.append(dict(text=' '.join(w['text'] for w in group),bbox=bbox))
    return dict(language=language,dpi=dpi,words=words,lines=lines,mean_confidence=sum(w['confidence'] for w in words)/len(words) if words else None,review_required=True)
