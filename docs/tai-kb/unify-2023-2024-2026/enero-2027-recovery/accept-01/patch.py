import sys,json,zipfile,hashlib,collections as co,importlib.util,re,pathlib as P
from templates import ANS
from core_review import D,LOW
I=P.Path('inputs');p=P.Path('out/TAI-Enero-2027-Estrategico-Recuperado.xmind');out=P.Path('accept/out');out.mkdir(exist_ok=True)
sp=importlib.util.spec_from_file_location('b',I/'minimos-v2-v3_build_minimos.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
b.CONFIG=json.load(open(I/'config__profiles__device-tcl.json'));b.PAL=b.CONFIG['profiles']['contrast'];b.TYPO=b.CONFIG['typography']
oldhash=hashlib.sha256(p.read_bytes()).hexdigest();assert oldhash=='a13a02fdee4789d46d87b4c1f99f90d9208ec836c27c1ffdac6f3cbacbf0c277'
with zipfile.ZipFile(p) as z: ss=json.loads(z.read('content.json'))
def sid(*a):return b.sid('strategic-recovery-2026-12-28',*a)
nodes={t['id']:t for s in ss for t in b.walk(s['rootTopic'])}; originalids=set(nodes);oldlinks={t['id']:t['href'] for t in nodes.values() if 'href' in t};oldtypes={t['id']:t.get('structureClass') for t in nodes.values()}
def pre(t,txt):
 old=b.plain(t); first=old.splitlines()[0] if old else ''
 # Keep the existing identity-first note contract (UID, question ID, semantic key).
 prefix=first+'\n\n' if first.startswith(('ID de unidad: ','UID: ','Libre-')) else ''
 b.note(t,prefix+txt+'\n\nHISTORIAL ANTERIOR (conservar, no utilizar como estado actual):\n'+old)
def add(t,txt):b.note(t,b.plain(t)+'\n\n'+txt)
def topic(*args,**kw):return b.topic(*args,**kw)
refindex=co.defaultdict(list)
for t in nodes.values():
 if t.get('href','').startswith('xmind:#'):refindex[t['href'][7:]].append(t)
def refs_for(id):return refindex[id]
urls={'2026-A':'https://sede.inap.gob.es/sites/sede/files/public/2026-10/PlantillarespuestasDefTAI-L-A_G4WN8WY1M8_154AB89SD658.pdf','2026-B':'https://sede.inap.gob.es/sites/sede/files/public/2026-10/PlantillarespuestasDefTAI-L-B_35JU78W1JX_154AB89SD658.pdf','2023-single':'https://temariotai.com/examenes/2022_RESPUESTAS.pdf'}
direct23='https://sede.inap.gob.es/documents/59312/2194858/PlantillaRespuestas%2BDEFINITIVA%2BTAI-L_oep2022.pdf/54977d89-8c20-cb49-d715-23cb72681c35'
cut='https://sede.inap.gob.es/sites/sede/files/public/2026-10/PUNTUACIONESMINIMASEJERUNICOTAIL_9YTKWZN8GR_154AB89SD658.pdf'
Q={x['id']:x for y in (2023,2024,2026) for x in json.load(open(I/f'questions-{y}.json'))}
g={b.plain(t).splitlines()[0]:t for t in nodes.values() if b.plain(t).splitlines() and b.plain(t).splitlines()[0] in Q and 'Grupo de examen:' in b.plain(t)};assert len(g)==405
corr=[];groups=co.Counter();occurrences=co.Counter();changed=[];annulgroups=[];active_reserve=[]
for qid,q in Q.items():
 y=q['year']; qnode=g[qid]; vals=[];srcs=[]
 for o in q['occurrences']:
  model=o['model']; oid=o['id']; uid=o['uid']; _,sect,res,num=oid.split(':'); res=int(res);num=int(num); k=f'{y}-{model}'
  if y==2024:
   val='x' if q['status']=='annulled' else o['bankAnswer'];source='Plantilla definitiva local '+model+'; ZIP de originales 2024, comprobada previamente.'
  else:
   val=ANS[k][(sect,res)][num-1];source=urls[k]
   if y==2023:source+=' (copia PDF del documento CPS; original INAP no accesible: '+direct23+')'
   if y==2026:source+=' (PDF original del INAP, publicado 29/10/2026).'
  assert val in 'abcdx'; vals.append(val);srcs.append(f'{model}: '+('ANULADA' if val=='x' else val.upper())+' — '+source)
  # Official letter is per model, no inference from the other model.
  if y!=2024 and model!='B' and val!=o['bankAnswer']:changed.append([oid,o['bankAnswer'],val])
  occurrences[(str(y),'annulled' if val=='x' else 'definitive')]+=1
  role='ANULADA · sin opción correcta' if val=='x' else 'Definitiva '+val.upper()
  current='TAI-ENERO-ACCEPT-01 · ESTADO ACTUAL DE LA CPS: '+role+'\n'+source+'\nUID: '+uid+'\n'+oid
  on=nodes[sid('occ',uid)];on['title']='Modelo '+model+' · '+str(num)+' · '+role;pre(on,current)
  for a in 'abcd':
   t=nodes[sid('option',uid,a)]; lit=o['rawOptions'][a];display=str(lit).replace('\n',' ')[:132]+('…' if len(str(lit).replace('\n',' '))>132 else '')
   label='ANULADA · no puntúa' if val=='x' else ('Correcta definitiva' if a==val else 'Incorrecta según definitiva')
   t['title']=a.upper()+' · '+label+' · '+display
   pre(t,current+'\nOpción '+a.upper()+': '+label+'\nLa calificación no valida el destino semántico.')
   # Keep reverse-link identities, show corrected official roles for each option.
   for r in refs_for(t['id']):
    if r['id']==t['id']:continue
    pre(r,'Respuesta actual: '+role+' · opción '+a.upper()+' · '+label)
  corr.append({'year':y,'group':q['group'],'questionId':qid,'occurrence':oid,'uid':uid,'model':model,'answer':None if val=='x' else val,'status':'annulled' if val=='x' else 'definitive','source':source,'priorAnswer':o['bankAnswer'],'priorStatus':o['bankAnswerStatus']})
 assert ('x' in vals)==all(v=='x' for v in vals)
 annul=vals[0]=='x';newstatus='annulled' if annul else q['status'];assert newstatus!='annulled' or annul
 groups[(str(y),'annulled' if annul else 'definitive')]+=1
 # Exact group plus both models retained. Annulled nodes are moved out of ordinary/reserve grouping in 2026.
 curr='TAI-ENERO-ACCEPT-01 · ESTADO ACTUAL: '+('ANULADA, sin puntuación' if annul else 'Respuesta definitiva CPS')+'\n'+'\n'.join(srcs)
 pre(qnode,curr)
 if annul and q['status']!='annulled':
  annulgroups.append(qid);qnode['title']=qnode['title'].replace('Ordinaria','ANULADA').replace('Reserva','ANULADA') if ' · ' in qnode['title'] else qnode['title']+' · ANULADA'
  # Rename forward link to primary to prevent any representation of correct answer as active.
  for t in b.children(qnode):
   if t['title'].startswith('Destino primario candidato'):t['title']='Destino histórico · pregunta anulada · '+t['title'].split(' · ',1)[1]
 if q['year']==2026 and qid.endswith('primera parte:1:1'):
  active_reserve.append(qid);add(qnode,'Reserva 1 de primera parte: aplicable por orden tras anulación de la pregunta ordinaria, conforme a las bases. Mantener tipo reserva, no contar doble.')
 for r in refs_for(qnode['id']):pre(r,curr)
# 2026 group positions moved to explicit annulled buckets, reuse existing node IDs and links.
s26=next(s for s in ss if s['title']=='05 · Examen 2026 · enlaces por opción')
for qid in annulgroups:
 qnode=g[qid]
 for sec in b.children(s26['rootTopic']):
  for cat in b.children(sec):
   if qnode in b.children(cat):
    kids=b.children(cat);b.sub(cat,[t for t in kids if t['id']!=qnode['id']]);cat['title']=cat['title'].split(' · ')[0]+' · '+str(len(b.children(cat)))
    ann=topic(sid('accept-annulled',sec['id']),'Anuladas · 1',[qnode],structural=True,notes='Clasificación oficial definitiva CPS 29/10/2026.')
    b.sub(sec,b.children(sec)+[ann])
assert len(annulgroups)==2
# Update study prioritization from the 24 held-back references, not from scratch.
st=ss[1]['rootTopic'];phase,nov,review,freq,cuts=b.children(st)
checked=[];held=[];accepted=[]
for r in b.children(review):
 unit=nodes[r['href'][7:]];k=b.key_of(unit);assert k in D or k in LOW
 if k in D:
  source,fact=D[k];msg='ACCEPT-01 · contraste dirigido de fuente primaria (28/12/2026).\n'+fact+'\nFuente: '+source+'\nConcepto de estudio candidato: no equivale a certificar toda la ficha ni su UID de producción.'
  pre(unit,msg)
  # Preserve existing content; replace only imprecise study statements with a source-backed formulation.
  if k in ('kb-ens-compromiso','kb-ens-art13','kb-eni-da1','kb-ens-criptografia','kb-nti-intermediacion','kb-ccn-emma'):
   child=b.children(unit)[0];prior=child['title'];child['title']=fact;pre(child,msg+'\nTítulo previo: '+prior)
  r['title']=unit['title']+' · fuente contrastada';pre(r,msg)
  checked.append(r);accepted.append(k)
 else:
  msg='ACCEPT-01 · fuera del núcleo prioritario: '+LOW[k];pre(unit,msg);pre(r,msg)
  r['title']=unit['title']+' · histórico / baja prioridad';held.append(r)
assert len(checked)==20 and len(held)==4
b.sub(review,held);review['title']='Archivo y baja prioridad · 4 referencias'
checkroot=topic(sid('accept-core-checked'),'20 referencias recuperadas para estudio · fuente primaria contrastada',checked,structural=True,notes='Estudiar como complemento del orden recomendado. La firma de aceptación no certifica el resto de la ficha ni su identidad de producción.')
b.sub(st,[phase,nov,checkroot,review,freq,cuts])
pre(st,'ACCEPT-01: 193 referencias del núcleo en prioridad de estudio (173 previas candidatas + 20 con contraste dirigido de fuente primaria), 4 históricas/de baja prioridad separadas. Son referencias editoriales, no 193 fichas exhaustivamente certificadas. La selección de 197 referencias permanece intacta. Las frecuencias y coberturas precedentes son instantáneas de la estrategia y no se recalculan aquí.')
pre(freq,'Frecuencia histórica de la instantánea anterior; no usar como peso activo ni estimación actualizada tras las anulaciones. El nuevo complemento de 20 referencias está arriba.')
cut1,cut2,cut3,cut4=b.children(cuts)
cut1['title']='CPS 29/10/2026 · turno general: 24/80 y 9,67/20 (puntuaciones directas mínimas)';pre(cut1,'Fuente primaria: '+cut+'\nCupo norma común 13, puntuaciones 24/80 y 6/20 según acta. La transformación sitúa el mínimo en 25 por parte.')
cut3['title']='Instantánea anterior: cobertura histórica candidata 47/19, 47/19, 47/20 · no recalculada';pre(cut3,'El histórico de cobertura quedó congelado antes de las dos nuevas anulaciones de 2026. No es un cálculo actualizado ni garantía de aprobar.')
for s in ss:
 if s['title'].startswith('05 · Examen ') or s['title'].startswith('V3 · Examen '):
  pre(s['rootTopic'],'ACCEPT-01: las respuestas definitivas figuran en la primera línea de las notas del grupo, modelo y opción. Las etiquetas antiguas son historial. 2023: copia de la CPS; 2024: originales locales; 2026: originales INAP. No se certifica el mapa de destinos.')
for s in ss:
 if s['title'].startswith('02 · Recorridos'):
  pre(s['rootTopic'],'Recorridos de la instantánea consolidada; no se recalculan frecuencias. Consultar anulación definitiva en cada pregunta. No utilizar el RD 209/2003 art. 18 ni la pregunta anulada sobre él como contenido activo.')
# Existing unit for withdrawn regulation: explicit historical note, routes already excluded by original scope.
hist=[t for t in nodes.values() if b.plain(t).startswith('ID de unidad: kb-rd209-2003-art18\nEpígrafe editorial:')]
assert len(hist)==1
pre(hist[0],'HISTÓRICO EXCLUIDO: RD 209/2003 art. 18, pregunta anulada en definitiva 2026 (A20/B17). No estudiar como normativa vigente. Conservar evidencia.')
pre(ss[0]['rootTopic'],'TAI-ENERO-ACCEPT-01 · Candidato de estudio revisado. Empezar por «01 · Aprobado estratégico»: 173 candidatos anteriores + 20 referencias contrastadas (193), cuatro históricas/baja prioridad separadas. Ya están las plantillas definitivas de los tres exámenes: 2023 copia CPS, 2024 fuentes locales, 2026 originales primarios A/B. 12 grupos anulados entre los tres años. 2026 general: corte 24/80 y 9,67/20. Sin certificación del conjunto ni apertura física XMind todavía.')
pre(ss[5]['rootTopic'],'Estado de respuesta: 405 grupos con plantilla definitiva; 393 válidos y 12 anulados. 675 ocurrencias: 657 válidas y 18 anuladas. El destino conceptual sigue siendo candidato; no es una prueba de calidad semántica.')
path=out/'TAI-Enero-2027-Estrategico-ACCEPT-01.xmind';b.package(path,ss,'V4')
with zipfile.ZipFile(path) as z:
 assert z.testzip() is None
 assert set(z.namelist())=={'content.json','metadata.json','manifest.json'}
 fs=json.loads(z.read('content.json')); assert json.loads(z.read('metadata.json'))['activeSheetId']==fs[0]['id']
fn=[t for s in fs for t in b.walk(s['rootTopic'])]; fi={t['id']:t for t in fn}; assert len(fi)==len(fn);assert len(set(s['id'] for s in fs))==len(fs);assert originalids<=set(fi);assert all(fi[k].get('href')==v for k,v in oldlinks.items());assert all(fi[k].get('structureClass')==v for k,v in oldtypes.items());assert all(t['href'][7:] in fi for t in fn if 'href' in t)
# Matrix shape and original profile compatibility: all 18 original sheets keep
# row/cell label correspondence and extensions.  All original node identities,
# structural types, styles and internal links remain.
orig=json.loads(zipfile.ZipFile(p).read('content.json'))
assert [s['id'] for s in fs]==[s['id'] for s in orig]
matrix_count=0
for old,new in zip(orig,fs):
 assert old['rootTopic']['structureClass']==new['rootTopic']['structureClass']
 assert old['rootTopic'].get('extensions')==new['rootTopic'].get('extensions')
 if new['rootTopic']['structureClass']==b.MATRIX:
  matrix_count+=1
  root=new['rootTopic'];cols=root['extensions'][0]['content'][0]['content']
  labels=[e['content'] for e in cols[1:]]
  assert len(labels)==len(set(labels))
  for row in b.children(root):assert [c['labels'][0] for c in b.children(row)]==labels
 for t in b.walk(old['rootTopic']):assert t.get('style')==fi[t['id']].get('style')
assert matrix_count==18
assert len(corr)==675;assert sum(v for (y,status),v in groups.items() if status=='annulled')==12;assert sum(v for (y,status),v in occurrences.items() if status=='annulled')==18
# Previous original unit identities and XMind structures/links not rewritten.
report={'task':'TAI-ENERO-ACCEPT-01','date':'2026-12-28','status':'structurally-accepted-study-candidate-physical-test-pending','previousSha256':oldhash,'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'bytes':path.stat().st_size,'sheets':len(fs),'topics':len(fn),'priorTopicsRetained':len(originalids),'internalLinks':len(oldlinks),'groups':{y:{s:n for (yy,s),n in groups.items() if yy==y} for y in ['2023','2024','2026']},'occurrences':{y:{s:n for (yy,s),n in occurrences.items() if yy==y} for y in ['2023','2024','2026']},'changedFromProvisional':changed,'newAnnullments':annulgroups,'2026TheoryReserve1Applicable':active_reserve,'coreChecked':accepted,'lowPriority':LOW,'studyCandidates':193,'matrixShapeValidated':18,'originalStylesAndStructuresPreserved':True,'physicalXMind':'not-run','nativeReader':'not-run; prior verified V3 unchanged format', 'sourceChecks':D,'sourcePdfHashes':{x.name:hashlib.sha256(x.read_bytes()).hexdigest() for x in P.Path('accept/sources').glob('*.pdf')},'sources':urls|{'2023-INAP-old':direct23,'cutoff':cut},'remainingOptionDestinations':112,'contextOnly':80,'mappingConflicts':27,'missingExplanationsNonCore':20,'productionChange':False}
(out/'accept-01.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
(out/'definitive-occurrences.json').write_text(json.dumps(corr,ensure_ascii=False,indent=2))
print(json.dumps({k:v for k,v in report.items() if k not in ('sourceChecks','sources','coreChecked','lowPriority')},ensure_ascii=False,indent=2))
