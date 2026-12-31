import json, zipfile, pathlib as P, importlib.util, hashlib, collections as co, re, unicodedata
I=P.Path('inputs');o=P.Path('out');path=o/'TAI-Enero-2027-Estrategico-Recuperado.xmind'
sp=importlib.util.spec_from_file_location('b',I/'minimos-v2-v3_build_minimos.py');b=importlib.util.module_from_spec(sp);sp.loader.exec_module(b)
Bpath=P.Path('bank-recovered/bank.json');B=json.loads(Bpath.read_text());Q={x['id']:x for y in (2023,2024,2026) for x in json.load(open(I/f'questions-{y}.json'))}
R=json.load(open(o/'audit-core.json'))
ss=json.loads(zipfile.ZipFile(path).read('content.json'));nodes={t['id']:t for s in ss for t in b.walk(s['rootTopic'])}
def sid(*a):return b.sid('strategic-recovery-2026-12-28',*a)
def n(x):return re.sub(r'\s+',' ',unicodedata.normalize('NFC',x)).strip() if isinstance(x,str) else x
def append(t,txt):b.note(t,b.plain(t)+'\n\n'+txt)
existing={b.plain(t).splitlines()[0]:t for t in nodes.values() if b.plain(t).splitlines() and b.plain(t).splitlines()[0] in Q and ('Grupo de examen:' in b.plain(t))}
assert len(existing)==405
recover=0;recover_groups=0
for qid,q in Q.items():
 recovered_group=False
 qnode=existing[qid]
 details=[]
 for occ in q['occurrences']:
  row=B['questions'][occ['uid']];assert row['id']==occ['id']
  assert all(n(row['options'][a])==n(occ['rawOptions'][a]) for a in 'abcd')
  if occ['stem']:assert n(row['stem'])==n(occ['stem'])
  else:recover+=1;recovered_group=True
  assert row['stem']
  ex=B['exams'][row['exam_id']]
  source='Fuente original recuperada por UID exacto: '+ex['source']+' · página '+str(row['page'])+'\nPlantilla registrada en banco: '+str(ex['answer_source'])+'\nRespuesta histórica del banco: '+str(row['answer'])+' · '+row['answer_status']+'\nHistorial: '+json.dumps(row.get('answer_history'),ensure_ascii=False)+'\nHash de contenido: '+row['content_hash']
  occnode=nodes[sid('occ',occ['uid'])]
  append(occnode,'RECUPERACIÓN BANK.JSON (prevalece sobre «no disponible»):\nEnunciado: '+row['stem']+'\n'+source)
  for a in 'abcd':append(nodes[sid('option',occ['uid'],a)],source)
  details.append('Modelo '+str(occ['model'])+' · '+row['uid']+'\nEnunciado recuperado: '+row['stem']+'\n'+source)
 if recovered_group:recover_groups+=1
 append(qnode,'RECUPERACIÓN DE BANCO ORIGINAL · las ausencias de enunciado anteriores quedan resueltas:\n'+'\n\n'.join(details))
# Practical contexts in existing exam source sheets, not copied per question.
for s in ss:
 m=re.fullmatch(r'05 · Examen (\d{4}) · enlaces por opción',s['title'])
 if not m:continue
 y=m.group(1); contexts=[]
 for eid,ex in B['exams'].items():
  if eid.startswith('Libre-'+y+'-'):
   for sec,c in ex['contexts'].items():
    if c:contexts.append(eid+' · '+sec+'\n'+'\n'.join(c))
 append(s['rootTopic'],'Contextos de supuestos del banco original (extracción, no reconstrucción):\n\n'+'\n\n'.join(contexts))
append(ss[0]['rootTopic'],'Actualización: los 270 enunciados omitidos por la rama consolidada se recuperaron de bank.json por coincidencia exacta de UID, ID y opciones. Los 405 grupos disponen de enunciado; no se cambia respuesta oficial/provisional. Archivo de origen: bank.json, SHA-256 '+hashlib.sha256(Bpath.read_bytes()).hexdigest())
assert recover==270 and recover_groups==135
b.package(path,ss,'V4')
with zipfile.ZipFile(path) as z:
 assert z.testzip() is None
 final=json.loads(z.read('content.json'))
nns=[t for s in final for t in b.walk(s['rootTopic'])]; ids={t['id'] for t in nns}; assert len(ids)==len(nns)==R['nodes']; assert all(t['href'][7:] in ids for t in nns if t.get('href','').startswith('xmind:#'))
assert len([t for t in nns if 'RECUPERACIÓN BANK.JSON' in b.plain(t)])==675
R.update({'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'bytes':path.stat().st_size,'bankExactUidIdOptionsMatched':675,'bankSourceSha256':hashlib.sha256(Bpath.read_bytes()).hexdigest(),'bankRecoveredOccurrenceStems':recover,'bankRecoveredGroupStems':recover_groups,'questionsMissingStem':0})
(o/'audit-core.json').write_text(json.dumps(R,ensure_ascii=False,indent=2));print(json.dumps(R,ensure_ascii=False,indent=2))
