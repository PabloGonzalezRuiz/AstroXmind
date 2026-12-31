import fitz,re,sys,json,hashlib,unicodedata
from pathlib import Path

def collection_profile(toc):
 return bool(toc and re.match(r'^§\s*\d+\.',toc[0][1]) and any(re.match(r'^(?:Artículo\s+|Disposición\s+|ANEXO\b|NORMA TÉCNICA\b|[IVXLCDM]+\.\s)',t.replace('€',' '),re.I) for _,t,_ in toc[1:]))

def heading_candidate(text, spans, x):
 # Require a bold legal designator, not a prose reference. Conservative fallback.
 if not spans or not (spans[0]['flags'] & 16) or not 75 <= x <= 115:return False
 return bool(re.match(r'^(?:Artículo \d+(?: (?:bis|ter|quater|quinquies|sexies))?\.|Disposición (?:adicional|transitoria|derogatoria|final)(?: [\wáéíóú]+)?\.)',text))

def bookmark_key(text):
 # Comparison only: retain physical text in output.
 text=unicodedata.normalize('NFC',text.replace('€',' '))
 text=re.sub(r'(?i)^(T[IÍ]TULO|CAP[IÍ]TULO|ANEXO)(\s+(?:PRELIMINAR|[IVXLCDM]+(?: BIS)?|[UÚ]NICO|PRIMERO|SEGUNDO|TERCERO|CUARTO|QUINTO|SEXTO|SÉPTIMO|OCTAVO|NOVENO|DÉCIMO|[0-9]+[A-Z]?))?\.?(?=\s|$)',lambda m:m.group(0).replace('.','').replace('TITULO','TÍTULO').replace('CAPITULO','CAPÍTULO').replace('UNICO','ÚNICO'),text)
 return re.sub(r'\s+','',text)

def extract(src):
 from preprocess import Block
 d=fitz.open(src); norm=lambda s:re.sub(r'\s+',' ',s).strip(); toc=d.get_toc(); collection=collection_profile(toc); start=0 if collection else next(p-1 for _,t,p in toc if t=='[Preámbulo]'); rows=[]; removed=[]; candidates=set()
 for i,p in enumerate(d):
  for b in p.get_text('dict')['blocks']:
   for l in b.get('lines',[]):
    t=norm(''.join(s['text'] for s in l['spans'])); x,y,*_=l['bbox']
    if not t:continue
    if (collection and ((y<70 and (t.startswith('NORMATIVA PARA INGRESO AL CUERPO DE TÉCNICOS AUXILIARES DE') or (i>0 and t.startswith(toc[0][1].split('.')[0]+' ')))) or (y>760 and re.fullmatch(r'– \d+ –',t)) or (i==0 and y<120 and t in ('INFORMÁTICA DE LA AE',)))) or (y<65 and t in ('BOLETÍN OFICIAL DEL ESTADO','LEGISLACIÓN CONSOLIDADA')) or (y>780 and re.fullmatch(r'Página \d+',t)):removed.append(dict(page=i+1,text=t,bbox=l['bbox']));continue
    if heading_candidate(t,l['spans'],x):candidates.add((i,x,y,t))
    rows.append((i,x,y,t))
 body=[r for r in rows if r[0]>=start]; out=[]; cur=[]; pos=0; level=2; counts={}; matched=[]
 def flush():
  if cur:out.append(Block("list_item" if re.match(r"^(?:\d+[.)]|[a-z]\)) ",cur[0][3]) else "paragraph", " ".join(r[3] for r in cur), source=f"page:{cur[0][0]+1}-{cur[-1][0]+1};lines:{cur[0][2]:.1f}-{cur[-1][2]:.1f}"));cur.clear()
 def heading(t,n):flush();out.append(Block('heading',t,n,source=f'page:{body[i][0]+1};y:{body[i][2]:.1f}'))
 # Match bookmark text against consecutive physical lines, never synthesize legal wording.
 for depth,label,page in toc[1:]:
  if label.startswith('['):continue
  target=norm(label.replace('€',' ')) ; found=None
  for j in range(pos,len(body)):
   if body[j][0]<page-1:continue
   if body[j][0]>page-1:break
   for k in range(j,min(j+40,len(body))):
    s=' '.join(r[3] for r in body[j:k+1]); variants=[s, re.sub(r'^(TÍTULO (?:PRELIMINAR|[IVXLCDM]+)|CAPÍTULO (?:[IVXLCDM]+|PRIMERO|SEGUNDO|TERCERO|CUARTO|QUINTO)) ',r'\1. ',s)]
    if body[k][0]!=page-1:break
    if target in variants or bookmark_key(target)==bookmark_key(s):found=(j,k);break
    if len(bookmark_key(s))>len(bookmark_key(target))+5:break
   if found:break
  if found:matched.append((found[0],found[1],target));pos=found[1]+1
  else:raise ValueError('Unmatched bookmark: '+target)
 native_count=len(matched)
 depths={norm(t.replace("€"," ")):l for l,t,p in toc[1:]}
 technical=collection and any(re.match(r"^(?:NORMA TÉCNICA|[IVXLCDM]+\.\s)",t) for _,t,_ in toc[1:])
 covered={i for j,k,t in matched for i in range(j,k+1)}
 supplemental=[]
 for j,r in enumerate(body):
  if j in covered or r not in candidates:continue
  # Only supplement after the first native article, avoiding preamble quotations.
  if not any(a<j and t.startswith('Artículo ') for a,b,t in matched):continue
  supplemental.append((j,j,r[3]))
 matched=sorted(matched+supplemental)
 lookup={j:(k,t) for j,k,t in matched}; i=0; prev=None; group=None; preamble=False
 while i<len(body):
  p,x,y,t=body[i]
  if i in lookup:
   k,label=lookup[i]; literal=' '.join(r[3] for r in body[i:k+1]); kind=label.split()[0].replace('TITULO','TÍTULO').replace('CAPITULO','CAPÍTULO').rstrip('.'); counts[kind]=counts.get(kind,0)+1
   if kind=='TÍTULO':level=2;n=2
   elif kind=='CAPÍTULO':level=3;n=3
   elif kind=='Sección':level=4;n=4
   elif kind=='Subsección':level=5;n=5
   elif kind=='ANEXO':level=2;n=2
   elif kind=='Disposición':
    g=label.split()[1]
    if g!=group:flush();group=g
    n=2
   elif technical:
    n=min(6,max(2,depths.get(label,2)))
   else:n=level+1
   heading(literal,n);prev=body[k];i=k+1;continue
  if not counts and re.fullmatch(r'[IVXLCDM]+',t) and x>200:heading(t,2)
  else:
   if not prev or x>=106 or (p==prev[0] and y-prev[2]>15):flush()
   cur.append(body[i])
  prev=body[i];i+=1
 flush(); title=norm(toc[0][1]); prefix=[r[3] for r in rows if r[0]==0 and r[3].startswith(('Jefatura','«BOE»','Referencia:'))]
 expected=re.sub(r'\s+','',''.join(r[3] for r in body)); actual=re.sub(r'\s+','',''.join(b.text for b in out));
 if expected!=actual:raise ValueError("BOE character sequence mismatch")
 blocks=[Block('heading',title,1,source='page:1')]+([] if collection else [Block('paragraph',t,source='page:1') for t in prefix])+out
 report=dict(pages=len(d),matched_bookmarks=native_count,supplemental_headings=[dict(page=body[j][0]+1,text=t) for j,k,t in supplemental],counts=counts,removed=len(removed),excluded_margin_lines=removed,excluded_index_lines=[dict(page=r[0]+1,text=r[3],x=r[1],y=r[2]) for r in rows if r[0]<start],body_nonwhitespace_preserved=True,cross_page_blocks=sum(bool(re.search(r'page:(\d+)-(?!\1;)(\d+);',b.source)) for b in out));d.close();return blocks,report
