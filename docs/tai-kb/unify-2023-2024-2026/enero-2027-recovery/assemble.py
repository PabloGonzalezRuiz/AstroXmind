"""Offline recovery overlay: existing V3 + existing catalog; no source regeneration."""
import json, zipfile, hashlib, collections as co, pathlib as P, importlib.util, re, copy
I=P.Path('inputs'); OUT=P.Path('out')
spec=importlib.util.spec_from_file_location('minimos',I/'minimos-v2-v3_build_minimos.py')
b=importlib.util.module_from_spec(spec);spec.loader.exec_module(b)
b.REPO=I;b.CONFIG=json.load(open(I/'config__profiles__device-tcl.json'));b.PAL=b.CONFIG['profiles']['contrast'];b.TYPO=b.CONFIG['typography']
def j(n):return json.load(open(I/n))
def sid(*a):return b.sid('strategic-recovery-2026-12-28',*a)
def T(*a,**kw):return b.topic(*a,**kw)
def S(id,title,kids,notes='',kind=b.TREE):return b.sheet(sid('sheet',id),title,T(sid('root',id),title,kids,level=0,structural=True,notes=notes),kind)
def uniq(x):return list(dict.fromkeys(x))
src=P.Path('recovered/TAI-2026-Teoria-Minimos-V3.xmind')
assert hashlib.sha256(src.read_bytes()).hexdigest()=='b0da4d944960931614696924c940823595a4ceab9568e9ef1a983b8acee65a8c'
V3=json.loads(zipfile.ZipFile(src).read('content.json'))
original=copy.deepcopy(V3)
C={x['key']:x for i in range(1,5) for x in j(f'catalog-0{i}.json')}
Q={x['id']:x for y in (2023,2024,2026) for x in j(f'questions-{y}.json')}
U=j('minimos-v2-v3_unit-map.json')['units']; IDX=j('catalog-index.json'); APPROVAL=j('aprobado-01.json'); A=APPROVAL['routes']['recommended']; CORE=A['distinctCoreReferences']; ROUTES=j('routes.json')['routes']; DOC=b.read_sources()
OVER={x['key']:x for x in APPROVAL['history']+APPROVAL['addedMargin']}
REF='c3e3cc5875930b02ae14c9a8a4ad1282336e0c29'; PRE='b5989c08623e62ce6f07f80ad8102a875dcf9fee'
BASE='https://github.com/PabloGonzalezRuiz/AstroXmind/blob/'
UNIFY=BASE+REF+'/docs/tai-kb/unify-2023-2024-2026/'
KB=BASE+REF+'/docs/tai-kb/'
assert len(C)==786 and len(Q)==405 and len(CORE)==197 and len(U)==163
nodes={t['id']:t for s in V3 for t in b.walk(s['rootTopic'])}
locations={k:{'id':v['location']['topicId'],'title':v['title'],'sheet':v['location']['sheetTitle'],'ep':v['epigraph'],'kind':'V3'} for k,v in U.items()}
manual={'kb-ipv4-capacidad':'IPv4: capacidad según prefijo','kb-mail-ports':'Puertos de correo (SMTP, IMAP, POP3)','kb-linux-routing':'Linux: tabla de rutas y ruta efectiva','kb-linux-tcp-diagnostics':'Linux: diagnóstico de conexiones TCP','kb-apache-virtualhost':'Apache: VirtualHost','kb-apt':'Amenaza persistente avanzada (APT)','kb-ccn-ada':'CCN: ADA (verificar catálogo)','kb-checkmk':'Monitorización: Checkmk','kb-dhcp-relay':'DHCP: relay','kb-ethernet-link-speed':'Ethernet: velocidad e indicadores','kb-firewalld-zones':'firewalld: zonas y reglas','kb-hash-integrity':'Integridad mediante hash','kb-https-redirect':'Redirección HTTP a HTTPS','kb-iisreset':'IIS: reinicio de servicios','kb-linux-audit':'Linux: auditoría auditd','kb-linux-fsck':'Linux: comprobación de sistemas de archivos','kb-linux-tar':'Linux: archivos tar y gzip','kb-linux-uname':'Linux: uname','kb-mdm-enrollment':'MDM: enrolamiento','kb-mysql-accounts':'MySQL: cuentas y hosts','kb-network-gateway':'Pasarelas de red','kb-powershell-copy':'PowerShell: Copy-Item','kb-sftp-ftps':'SFTP frente a FTPS','kb-sip-nat':'SIP, RTP y NAT','kb-squid':'Squid: proxy caché','kb-ssh-scp':'SSH y SCP','kb-systemd-services':'systemd: servicios','kb-tcpdump':'tcpdump: captura de tráfico','kb-thin-provisioning':'Almacenamiento: thin provisioning','kb-waf':'WAF: firewall de aplicaciones web','kb-windows-dns-flush':'Windows: caché DNS','kb-windows-local-users':'Windows: usuarios locales','kb-windows-route':'Windows: tabla de rutas','kb-security-dimensions':'Dimensiones de seguridad: integridad y disponibilidad'}
def scope(k):return C[k]['program2026']['screen'] if k in C else 'novelty-core'
def status(k):return {'candidate-fit':'Encaje curricular candidato; vigencia sin certificar','review-priority':'REVISAR antes de estudiar','deprecated':'HISTÓRICO: excluido del estudio','novelty-core':'Novedad de programa; proposiciones pendientes'}[scope(k)]
def freq(k,role='directOrdinary'):return C.get(k,{}).get('frequency',{}).get('total',{}).get(role,0)
for k,x in C.items():
 if k not in locations:
  ep=x['program2026']['epigraph'] or 'Sin epígrafe'
  grp=('Núcleo adicional' if k in CORE else ('Histórico excluido' if scope(k)=='deprecated' else ('Revisión curricular' if scope(k)=='review-priority' else 'Ampliación candidata')))
  locations[k]={'id':sid('unit',k),'title':manual.get(k,k[3:].replace('-',' ')),'sheet':grp+' · '+ep,'ep':ep,'kind':grp}
assert len(locations)==832 and len({l['id'] for l in locations.values()})==832
def ref(k,where,label=None,extra=''):
 l=locations[k];return T(sid('ref',where,k),label or l['title'],href=l['id'],notes=f"ID de unidad: {k}\nHoja de estudio: {l['sheet']}\n{status(k)}\nFrecuencia histórica (no peso): {freq(k)} directa; {freq(k,'alternativeOrdinary')} alternativa.\n{extra}")
def linktopic(where,title,dest,notes=''):return T(sid('link',where),title,href=dest,notes=notes)
def note_append(t,txt):b.note(t,b.plain(t)+'\n\n'+txt)
def excerpts(k):
 x=C[k]; d=[]; a=[]; sources=[]
 for z in DOC.get(k,[]):
  text=z['fragment'].strip()
  # Keep original prose, not headings metadata; use body as source candidate, no generated text.
  if text: d.append(('Lote editorial',text,BASE+REF+'/'+z['file']))
 for link in x['links']:
  q=Q[link['question']]
  if q['status']=='annulled':continue
  if link['role']=='direct' and q.get('primary')==k and q.get('primaryNote'):
   d.append(('Explicación primaria',q['primaryNote'],q.get('source') or UNIFY+'questions-'+str(q['year'])+'.json'))
  for op in q['options']:
   if op['letter'] not in link['options'] or k not in op['keys'] or not op.get('note'):continue
   if link['role']=='direct' and op['role']=='direct':
    d.append(('Explicación de respuesta registrada',op['note'],op.get('source') or q.get('source') or UNIFY+'questions-'+str(q['year'])+'.json'))
   else:
    a.append(('Explicación de alternativa (no afirmar como respuesta correcta)',op['note'],op.get('source') or UNIFY+'questions-'+str(q['year'])+'.json'))
  if q.get('source'):sources.append(q['source'])
 for x in (d,a):
  # dedup exact explanations, preserve all source references in unit note and question records
  pass
 return d,a,uniq(sources+[z[2] for z in d+a])
def group_notes(rows,where,label,max_visible=4):
 by={}
 for typ,body,source in rows:
  if body not in by:by[body]=[]
  if source not in by[body]:by[body].append(source)
 if not by:return None
 leaf=[]
 for i,(body,srcs) in enumerate(by.items()):
  # Full recovered explanation remains in note. Split long prose only at explicit sentence boundaries
  text=body.replace('\n',' ').strip()
  title=text if len(text)<=350 else text[:310].rsplit(' ',1)[0]+' […]'
  leaf.append(T(sid('excerpt',where,i),title,notes=body+'\nFuente/registro: '+'\n'.join(srcs)))
 return T(sid('excerpt-group',where),label,leaf[:max_visible],structural=True,notes='\n\n'.join(body+'\n'+ '\n'.join(ss) for body,ss in by.items()))
stats=co.Counter(); groups=co.defaultdict(list)
for k in sorted(C):
 x=C[k];l=locations[k]; dd,aa,sources=excerpts(k)
 if k in U:
  # preserve existing tree/matrix exactly; append provenance to unit note only
  t=nodes[l['id']]
  note_append(t,'TAI-KB · catálogo unificado: '+status(k)+'\nClave: '+k+'\n'+UNIFY+'catalog-index.json\nFrecuencias históricas: '+json.dumps(x['frequency'],ensure_ascii=False)+'\nRelaciones: '+json.dumps(x['links'],ensure_ascii=False))
  continue
 if dd:stats['direct_explanation']+=1
 if aa:stats['alternative_explanation']+=1
 if not (dd or aa):stats['no_explanation']+=1
 if k in CORE and dd:stats['core_added_explanation']+=1
 parts=[]
 if dd:parts.append(group_notes(dd,k+'-direct','Contenido editorial recuperado · verificar fuente',5 if k in CORE else 2))
 if aa:parts.append(group_notes(aa,k+'-alt','Contraste de alternativas · evidencia, no proposición válida',3 if k in CORE else 2))
 if not parts:parts=[T(sid('gap',k),'Sin explicación recuperada · no estudiar aún',notes='No se inventa una definición ni una fuente.')]
 note='ID de unidad: '+k+'\nEpígrafe editorial: '+l['ep']+'\n'+status(k)+'\nID XMind provisional, no ID canónico AstroXmind.\n'+UNIFY+'catalog-index.json\nFuente/estado: '+json.dumps(x['program2026'],ensure_ascii=False)+'\nOrígenes: '+json.dumps(x['origins'],ensure_ascii=False)+'\nCandidatos canónicos: '+json.dumps(x['canonicalCandidates'],ensure_ascii=False)+'\nAlias: '+json.dumps(x['aliases'],ensure_ascii=False)+'\nFrecuencias históricas: '+json.dumps(x['frequency'],ensure_ascii=False)+'\nRelaciones: '+json.dumps(x['links'],ensure_ascii=False)+'\nFuentes: '+'\n'.join(sources)
 t=T(l['id'],l['title'],parts,structural=True,notes=note);nodes[l['id']]=t;groups[l['sheet']].append(t)
# Context relationships preserved without duplication or physical moves.
relations=co.defaultdict(list)
for r in IDX['hierarchy']:
 if r['parent'] in locations and r['child'] in locations:relations[r['parent']].append(r)
for k,rs in relations.items():
 note_append(nodes[locations[k]['id']],'Relaciones temáticas de catálogo (contexto, no duplicación): '+json.dumps(rs,ensure_ascii=False))
catalog_sheets=[]
for name,ts in sorted(groups.items(),key=lambda z:(0 if z[0].startswith('Núcleo') else 1,z[0])):
 catalog_sheets.append(S('catalog:'+name,name,ts,notes='Cada unidad tiene una clave única. No confundir extracción de evidencia, vigencia o encaje editorial con temario certificado.',kind=b.TABLE))
# Strategy and navigable routes. The original hierarchy and 60 sheets stay intact.
review=[k for k in CORE if scope(k)=='review-priority']; provisional=[k for k in CORE if k not in review and scope(k)!='deprecated']
phases=[]
for ph in A['phaseOrder']:
 ks=ph['keys']; phased=[k for k in ks if k in provisional]
 kids=[ref(k,'phase:'+ph['id']) for k in phased]
 if not kids:kids=[T(sid('diagnosis',ph['id']),'Diagnóstico: comparar supuesto II y supuesto I; comprobar novedades.')]
 phases.append(T(sid('phase',ph['id']),ph['title'],kids,structural=True,notes=ph['rule']+'\n'+str(ph['novelty'])))
modules=[]
for m in APPROVAL['novelty']['modules']:
 modules.append(T(sid('module',m['id']),m['title'],[ref(k,'module:'+m['id']) for k in m['core']],structural=True,notes='\n'.join(m['objectives']+m['sources'])+'\n'+m['verification']))
strategy=S('strategy','01 · Aprobado estratégico',[
 T(sid('phase-root'),'Orden recomendado · Sistemas como prioridad',phases,structural=True,notes='No estudiar ambas especialidades completas. Prioridad Pablo: Sistemas, Desarrollo como plan B.'),
 T(sid('novelty-root'),'Novedades obligatorias · 48 referencias',modules,structural=True),
 T(sid('review-root'),f'Revisión prioritaria separada · {len(review)} referencias del núcleo', [ref(k,'core-review') for k in review],structural=True,notes='No se da por vigente ni se oculta la carencia. Revisar antes de considerar aprendido.'),
 T(sid('freq-root'),'Frecuencia histórica directa · repaso', [ref(k,'freq',f'{freq(k)} · '+locations[k]['title']) for k in sorted(provisional,key=lambda k:(-freq(k),locations[k]['ep'],k))],structural=True),
 T(sid('cutoff'),'Cortes y sensibilidad · no son garantía',[
 T(sid('cutoff1'),'Mayo 2026: 24/80 y 9,67/20 (fuentes secundarias; PDF definitivo no accesible)'),
 T(sid('cutoff2'),'Objetivo orientativo del plan: 35–40/80 y 14–16/20 netos; no corte oficial'),
 T(sid('cutoff3'),'Cobertura histórica candidata 47/19, 47/19, 47/20 · 2023, 2024, 2026'),
 T(sid('cutoff4'),'Penalización −1/3; blancos 0. Dos partes eliminatorias. No garantiza plaza.')],structural=True,notes='Informe recuperado: '+UNIFY+'aprobado-01.md\n'+UNIFY+'strategy-2027.md\nComparación por grupos de preguntas, no predicción.')],
 notes='197 referencias distintas (151 históricas + 48 novedades, dos coincidencias). Las 24 marcadas para revisión se apartan de las rutas de estudio provisional; las restantes NO están certificadas. El núcleo de teoría V3 mantiene 163 unidades originales.')
route_nodes=[]
for r in ROUTES:
 ks=r['curricularCandidates']
 reviewr=r['scopeReview']; depr=r['deprecated']
 route_nodes.append(T(sid('route',r['name']),r['name'],[
 T(sid('routegood',r['name']),f'Preselección curricular ({len(ks)})',[ref(k,'route:'+r['name']+':fit') for k in ks],structural=True),
 T(sid('routereview',r['name']),f'Revisión separada ({len(reviewr)})',[ref(k,'route:'+r['name']+':review') for k in reviewr],structural=True),
 T(sid('routedep',r['name']),f'Histórico excluido ({len(depr)})',[ref(k,'route:'+r['name']+':deprecated') for k in depr],structural=True)],structural=True,notes=f"Candidatos {len(r['candidates'])}, confirmados activos {len(r['confirmedActive'])}. Reservas: {len(r['reserveOnly'])}; no activadas por inferencia. Fuente: {UNIFY}routes.json"))
routes=S('routes','02 · Recorridos TAI-KB',route_nodes,notes='Recuperación exacta de las ocho rutas candidatas. No es activación ni certificación; se preserva el filtro curricular y el archivo.')
# GSI: existing reviewed associations only; keep candidate status, no added TAI frequency.
gsi=j('gsi_reviewed.json')['rows'];gg=[]; positive=0; invalid=0
for i,r in enumerate(gsi):
 if 'discard' in r['classification'] or r['classification'] in ('false-positive','unrelated','different','no-match'):invalid+=1;continue
 ks=[k for k in r['existingTaiUnitCandidates'] if k in locations]
 if not ks:continue
 positive+=1
 gg.append(T(sid('gsi',r['gsi'],i),r['gsi']+' · '+r['classification'],[ref(k,'gsi:'+str(i),extra=r['note']) for k in ks],structural=True,notes=json.dumps(r,ensure_ascii=False)+'\n'+BASE+PRE+'/docs/tai-kb/gsi/reviewed.json'))
# only reviewed concepts with targets; no unreviewed 131 lexical candidates presented as facts
gsi_sheet=S('gsi','03 · Evidencias GSI',gg,notes='Cruces seleccionados de GSI. Solo relaciones que tienen destino de catálogo; no prueba de autoría ni frecuencia de TAI. Los descartes quedan en el registro original: '+BASE+PRE+'/docs/tai-kb/gsi/reviewed.json')
trib=j('tribunal-sources.json')
tribnodes=[]
for i,r in enumerate(trib['sources']):
 t=T(sid('tribsource',r['id']),r['id'],notes=json.dumps(r,ensure_ascii=False)+'\nHipótesis de fuente: no atribución al tribunal.');tribnodes.append(t)
for i,r in enumerate(trib['patterns']):
 tribnodes.append(T(sid('tribpattern',i),'Patrón documentado '+str(i+1),notes=json.dumps(r,ensure_ascii=False)))
for name in ['new-topics-sources-01.md','tribunal-training-sources-02.md','tribunal-crosswalk-01.md']:
 # keep source guide exactly in notes, not active facts
 txt=(I/name).read_text()
 tribnodes.append(T(sid('tribdoc',name),name,notes=txt+'\n'+BASE+PRE+'/docs/tai-kb/'+name))
tribsheet=S('trib','04 · Fuentes y patrones del tribunal',tribnodes,notes='Evidencia e hipótesis ya recuperadas. No se afirma que el tribunal haya utilizado las fuentes. No añadir conocimiento externo sin verificación.')
start=S('start','00 · Enero 2027 · Estudio estratégico',[
 linktopic('entry-strategy','Empezar: 197 referencias del plan estratégico',strategy['rootTopic']['id'],'163 de teoría previa + 34 conocimientos recuperados; revisar las 24 referencias marcadas.'),
 linktopic('entry-v3','Teoría mínima original · 163 unidades y fichas',V3[0]['rootTopic']['id']),
 linktopic('entry-routes','Temario fundamental y expandido · por año',routes['rootTopic']['id']),
 linktopic('entry-gsi','Cruces GSI revisados',gsi_sheet['rootTopic']['id']),
 linktopic('entry-trib','Fuentes y patrones · investigación recuperada',tribsheet['rootTopic']['id']),
 T(sid('catalog-start'),'Catálogo de ampliación y archivo',[linktopic('catalog:'+s['id'],s['title'],s['rootTopic']['id']) for s in catalog_sheets],structural=True)
 ],notes='Candidato estudiable y trazable, no certificado ni importable. Fecha 28/12/2026. El contenido original V3 se conserva; el resto son extractos documentales y relaciones existentes. No confundir candidatos o alternativas incorrectas con conocimiento verificado. Fuentes: '+UNIFY+'README.md')
sheets=[start,strategy,routes,gsi_sheet,tribsheet]+V3+catalog_sheets
def verify(path):
 with zipfile.ZipFile(path) as z:
  assert z.testzip() is None
  ss=json.loads(z.read('content.json'))
 nn=[t for s in ss for t in b.walk(s['rootTopic'])]
 ids=[t['id'] for t in nn]; idset=set(ids)
 assert len(ids)==len(idset)
 assert len({s['id'] for s in ss})==len(ss)
 h=[t['href'][7:] for t in nn if t.get('href','').startswith('xmind:#')]
 assert set(h)<=idset,(set(h)-idset)
 actual={t['id']:t for t in nn}
 assert set(l['id'] for l in locations.values())<=idset
 for k,l in locations.items():assert 'ID de unidad: '+k in b.plain(actual[l['id']])
 # Every original node survives with title, structure and original descendants; notes can be enriched.
 for s in original:
  for t in b.walk(s['rootTopic']):
   a=actual[t['id']];assert a['title']==t['title'];assert a.get('structureClass')==t.get('structureClass');assert a.get('href')==t.get('href')
   assert all(x['id'] in idset for x in b.children(t))
   if b.plain(t):assert b.plain(t) in b.plain(a)
 assert len(set(CORE))==197 and len(set(A['noveltyCore']))==48
 assert not any(scope(k)=='deprecated' for k in provisional)
 return {'sheets':len(ss),'nodes':len(nn),'links':len(h),'uniqueDestinations':len(set(h)),'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'bytes':path.stat().st_size}
p=OUT/'TAI-Enero-2027-Estrategico-Recuperado.xmind';b.package(p,sheets,'V4');report=verify(p)
report.update({'unitKeys':len(locations),'originalUnits':len(U),'addedCatalogKeys':len(C)-len(set(C)&set(U)),'strategicCore':len(CORE),'strategyNonReview':len(provisional),'strategyReview':len(review),'noveltyReferences':48,'recoveredNewCoreFacts':stats['core_added_explanation'],'catalogEvidence':dict(stats),'gsiLinkedRows':positive,'gsiClassifications':dict(co.Counter(x['classification'] for x in gsi)),'tribunalSourceRecords':len(trib['sources']),'sourceCommit':REF,'priorCommit':PRE,'originalV3SHA256':hashlib.sha256(src.read_bytes()).hexdigest(),'status':'recovered-candidate-not-certified-not-importable'})
print(json.dumps(report,ensure_ascii=False,indent=2));(OUT/'audit-core.json').write_text(json.dumps(report,ensure_ascii=False,indent=2))
