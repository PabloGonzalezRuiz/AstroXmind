"""Navigation projection of persisted exam/option relations; no new semantic mapping."""
import runpy, re, collections as co, json, zipfile, hashlib, pathlib, unicodedata
g=runpy.run_path('assemble.py')
globals().update({k:v for k,v in g.items() if not k.startswith('__')})
# Existing V3 questions are reused, not duplicated. Index projections lead to them.
old_questions={}
for s in V3[-3:]:
 for t in b.walk(s['rootTopic']):
  nt=b.plain(t); first=nt.splitlines()[0] if nt else ''
  if first in Q:
   assert first not in old_questions
   old_questions[first]=t
assert len(old_questions)==145
existing_notes={t['id']:b.plain(t) for s in sheets for t in b.walk(s['rootTopic'])}
existing_ids={t['id'] for s in sheets for t in b.walk(s['rootTopic'])}
back=co.defaultdict(dict); grouped=co.defaultdict(lambda:co.defaultdict(list)); qids={}; optids={}; metrics=co.Counter(); failures=co.Counter()
statuslabel={'ordinary':'Ordinaria','reserve':'Reserva','annulled':'Anulada'}
def norm(s):return re.sub(r'\s+',' ',unicodedata.normalize('NFC',s)).strip() if isinstance(s,str) and s.strip() else None
for q in Q.values():
 qid=q['id']; y=q['year']; section=qid.split(':')[1]; num=qid.split(':')[-1]; res=q['status']; qtitle=f"{section.capitalize()} · {statuslabel[res]} · {num}"
 t=old_questions.get(qid)
 if t is None:
  t=T(sid('question',qid),qtitle,notes=b.hist_note(q),structural=True)
  metrics['new_groups']+=1
 else:metrics['reused_groups']+=1
 qids[qid]=t['id']
 newkids=list(b.children(t))
 if q.get('primary') in locations:
  k=q['primary'];newkids.append(ref(k,'questionprimary:'+qid,label='Destino primario candidato · '+locations[k]['title'],extra=f"{q['answerStatus']} · conflicto: {q['correctMappingConflict']}"))
  back[k][t['id']]=('Pregunta · '+str(y)+' '+qtitle,qid+' · '+q['answerStatus'])
  metrics['groups_with_primary']+=1
 else:metrics['groups_missing_primary']+=1
 # Context and other direct candidates from existing catalog, existing references remain
 for k in uniq(q.get('directCandidates',[])+q.get('relatedCandidates',[])):
  if k not in locations or k==q.get('primary'):continue
  newkids.append(ref(k,'questioncontext:'+qid,label='Destino adicional o contexto · '+locations[k]['title'],extra='Relación editorial, no certificación.'))
  back[k][t['id']]=('Pregunta · '+str(y)+' '+qtitle,qid+' · relación adicional')
 source_occ=q['occurrences'][0]
 assert source_occ['model'] in ('A','single')
 refraw=source_occ['rawOptions']; refopts={o['letter']:o for o in q['options']}
 for occ in q['occurrences']:
  model=occ['model']; uid=occ['uid']; oid=occ['id']
  metrics['occurrences']+=1;resparts=[]
  for letter in 'abcd':
   literal=occ['rawOptions'].get(letter); optionid=sid('option',uid,letter);optids[(uid,letter)]=optionid
   if model in ('A','single'):
    mapped=letter;method='reference-model'
   else:
    # Only unique normalized exact option text can inherit an A mapping.
    matches=[a for a,v in refraw.items() if norm(literal) is not None and norm(v)==norm(literal)]
    mapped=matches[0] if len(matches)==1 else None;method='exact-option-text' if mapped else 'unresolved-model-equivalence'
   o=refopts.get(mapped) if mapped else None
   keys=[k for k in (o.get('keys',[]) if o else []) if k in locations]
   rel=[k for k in (o.get('relatedKeys',[]) if o else []) if k in locations and k not in keys]
   an=occ.get('bankAnswer');ast=occ.get('bankAnswerStatus')
   role='Anulada' if res=='annulled' else ('Respuesta registrada · '+str(ast) if an==letter else 'Alternativa · respuesta del banco '+str(ast))
   if not an and res!='annulled':role='Respuesta no disponible para este modelo'
   note=f"UID: {uid}\nOcurrencia: {oid}\nGrupo: {q['group']}\nModelo: {model}\nOpción: {letter.upper()}\nConvocatoria/año efectivo: {y} (2026: convocatoria 2025)\nLiteral: {literal if literal else '[no recuperado]'}\nRespuesta del banco: {an} · {ast}\nRespuesta definitiva de grupo: {q.get('definitiveAnswer')} · B: {q.get('answerB')}\nMétodo de equivalencia: {method}\nLetra A/single: {mapped}\nEstado: {res}\nOriginal: {json.dumps(q['literalRecord'],ensure_ascii=False)}\n"
   if o:note+='Explicación recuperada: '+str(o.get('note'))+'\nEstado del enlace: '+str(o.get('linkStatus'))+'\nFuente: '+str(o.get('source'))+' · '+str(o.get('sourceStatus'))+'\nRegistro previo: '+json.dumps(o,ensure_ascii=False)
   else:note+='SIN MAPEO: texto no equivalente de forma única; no se inventa destino ni respuesta.'
   dests=uniq(keys+rel)
   lab=f"{letter.upper()} · {role} · "+((str(literal).replace('\n',' ')[:132]+('…' if len(str(literal))>132 else '')) if literal else '[literal pendiente]')
   kids=[]
   for k in dests:
    relation='Destino candidato' if k in keys else 'Contexto relacionado'
    kids.append(ref(k,'option:'+uid+':'+letter,label=relation+' · '+locations[k]['title'],extra=str(o.get('linkStatus')) if o else ''))
    back[k][optionid]=(str(y)+' · '+section+' '+num+' · '+model+' '+letter.upper(),uid+' · '+role+' · '+str(o.get('linkStatus'))+' · '+method)
   if keys:
    metrics['options_with_destination']+=1
    if o['linkStatus']=='context-only-pending-specific-link':metrics['options_context_only']+=1
   elif o and 'no-independent-unit' in o['linkStatus']:
    metrics['options_no_independent_unit']+=1
    assert o.get('note')
   else:
    metrics['options_pending_destination']+=1
    failures[method if not o else o['linkStatus']]+=1
   if o and o.get('note'):metrics['options_explained']+=1
   if not literal:metrics['options_missing_literal']+=1
   if not keys and not rel:
    # Explanation belongs to the option itself, not an invented curricular concept.
    msg=str(o.get('note')) if o and o.get('note') else 'Sin explicación recuperada; cotejar original.'
    kids=[T(sid('option-explanation',uid,letter),msg[:250],notes=msg)]
   resparts.append(T(optionid,lab,kids,href=(locations[keys[0]]['id'] if len(keys)==1 else None),notes=note))
  occnode=T(sid('occ',uid),'Modelo '+model+' · '+oid.split(':')[-1],resparts,structural=True,notes='UID: '+uid+'\n'+oid+'\nHistórico: '+str(occ.get('historicalCode'))+'\nEnunciado: '+str(occ.get('stem') or '[no disponible]')+'\n'+str(occ.get('bankAnswer'))+' · '+str(occ.get('bankAnswerStatus')))
  newkids.append(occnode)
 b.sub(t,newkids)
 # for already existing group canonical place, add navigational pointer only
 v=t if qid not in old_questions else linktopic('fullindex:'+qid,qtitle+' (abre pregunta)',t['id'],qid)
 grouped[y][section].append((res,v))
# 3 full exam sheets; preserve older V3 canonical groups.
exam_sheets=[]
for y,parts in sorted(grouped.items()):
 sections=[]
 for sect,rs in parts.items():
  kids=[]
  for res in ('ordinary','reserve','annulled'):
   vv=[v for rr,v in rs if rr==res]
   if vv:kids.append(T(sid('examstatus',y,sect,res),statuslabel[res]+'s · '+str(len(vv)),vv,structural=True))
  sections.append(T(sid('examsection',y,sect),sect.capitalize(),kids,structural=True))
 exam_sheets.append(S('examfull:'+str(y),f'05 · Examen {y} · enlaces por opción',sections,notes='Los 135 grupos del catálogo de este año. A/B solo se vinculan por literal normalizado exacto; respuestas oficiales pendientes señaladas. Los destinos son candidatos, no certificación de la opción.'))
exam_index=S('exams','05 · Exámenes oficiales recuperados',[linktopic('indexexam:'+s['id'],s['title'],s['rootTopic']['id']) for s in exam_sheets],notes='405 grupos de examen y 675 ocurrencias. Los códigos históricos sin recuperar no se inventan. Las alternativas sin conocimiento independiente conservan explicación.')
# Inverse links grouped by epigraph. Unit topic itself receives the native hyperlink to inverse.
backgroups=co.defaultdict(list); inv_ids={}; inverse_edges=0
for k,bs in back.items():
 loc=locations[k];n=nodes[loc['id']];inv= sid('inverse',k);inv_ids[k]=inv
 assert 'href' not in n, (k,n.get('href'))
 n['href']='xmind:#'+inv
 note_append(n,'Enlace del propio nodo: navegación inversa a sus preguntas y opciones. Los destinos históricos no implican validación.')
 inverse_edges+=len(bs)
 kids=[linktopic('back:'+k+':'+i,label,i,nt) for i,(label,nt) in bs.items()]
 backgroups[loc['ep']].append(T(inv,loc['title'],[ref(k,'inverse-return')]+kids,structural=True,notes='Clave: '+k+'\nReferencias inversas basadas en relaciones persistidas.'))
inverse_sheets=[S('inverse:'+ep,'06 · Inversa · '+ep,ts,notes='Desde el concepto a cada pregunta/alternativa con mapeo disponible, y retorno a la unidad.') for ep,ts in sorted(backgroups.items())]
inverse_index=S('inverseindex','06 · Navegación inversa',[linktopic('inverse-menu:'+s['id'],s['title'],s['rootTopic']['id']) for s in inverse_sheets])
# The four linked GSI reviews whose candidate key is absent are kept as evidence, not generated.
pending_gsi=[]
for i,r in enumerate(gsi):
 if r['classification']!='reject' and not any(k in locations for k in r['existingTaiUnitCandidates']):
  pending_gsi.append(T(sid('gsi-pending',i),r['gsi']+' · destino ausente',notes=json.dumps(r,ensure_ascii=False)+'\nSin nodo existente; no se inventa destino. '+BASE+PRE+'/docs/tai-kb/gsi/reviewed.json'))
b.sub(gsi_sheet['rootTopic'],b.children(gsi_sheet['rootTopic'])+[T(sid('gsi-pending-group'),'Cruces pendientes de destino (4)',pending_gsi,structural=True)])
b.sub(start['rootTopic'],b.children(start['rootTopic'])[:3]+[linktopic('entry-exams','Exámenes · todos los grupos/modelos/alternativas',exam_index['rootTopic']['id']),linktopic('entry-inverse','Navegación inversa · conocimiento a preguntas',inverse_index['rootTopic']['id'])]+b.children(start['rootTopic'])[3:])
sheets=sheets[:5]+[exam_index,inverse_index]+sheets[5:]+exam_sheets+inverse_sheets
path=OUT/'TAI-Enero-2027-Estrategico-Recuperado.xmind'
b.package(path,sheets,'V4')
# Independently verify structural integrity, source titles and mappings.
with zipfile.ZipFile(path) as z:
 assert z.testzip() is None
 ss=json.loads(z.read('content.json'))
nn=[t for s in ss for t in b.walk(s['rootTopic'])]; ids=[t['id'] for t in nn]; idset=set(ids)
assert len(ids)==len(idset) and len({s['id'] for s in ss})==len(ss)
assert existing_ids<=idset
actual={t['id']:t for t in nn};hrefs=[t['href'][7:] for t in nn if t.get('href','').startswith('xmind:#')]
assert set(hrefs)<=idset
for s in original:
 for t in b.walk(s['rootTopic']):
  a=actual[t['id']];assert a['title']==t['title'];assert a.get('structureClass')==t.get('structureClass')
  if t.get('href'):assert a.get('href')==t['href']
  if b.plain(t):assert b.plain(t) in b.plain(a)
  assert all(x['id'] in idset for x in b.children(t))
assert len(qids)==405 and len(optids)==2700 and metrics['occurrences']==675
assert metrics['options_with_destination']+metrics['options_no_independent_unit']+metrics['options_pending_destination']==2700
for k,bs in back.items():
 t=actual[locations[k]['id']];assert t['href']=='xmind:#'+inv_ids[k]
 bks={x.get('href','')[7:] for x in b.children(actual[inv_ids[k]])}
 assert set(bs)<=bks
# Check bidirectional option/knowledge references; every backreference is present and every mapped destination has inverse.
for k,bs in back.items():
 for dest in bs:
  if dest in set(optids.values()):
   option=actual[dest];assert 'xmind:#'+locations[k]['id'] in {x.get('href') for x in b.walk(option)}
assert all(k in locations for k in CORE)
report.update({'sheets':len(ss),'nodes':len(nn),'links':len(hrefs),'uniqueDestinations':len(set(hrefs)),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'bytes':path.stat().st_size,
'examMetrics':dict(metrics),'optionPendingReasons':dict(failures),'inverseUnits':len(back),'inverseEdges':inverse_edges,'gsiPendingDestinations':len(pending_gsi),
'questionsByAnswerStatus':dict(co.Counter(q['answerStatus'] for q in Q.values())),
'questionsMissingStem':sum(not any(o.get('stem') for o in q['occurrences']) for q in Q.values()),
'questionsMappingConflict':sum(bool(q['correctMappingConflict']) for q in Q.values()),
'certifiedActive':0,'physicalXMindTest':'not-run','priorNativeReaderTest':'V3 exact hash verified; V4 native client/reader not rerun'})
print(json.dumps(report,ensure_ascii=False,indent=2));(OUT/'audit-core.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
