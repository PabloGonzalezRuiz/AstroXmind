#!/usr/bin/env python3
"""Offline candidate V2/V3 exporter. No network, no production import."""
import argparse, collections, copy, csv, hashlib, json, pathlib, re, zipfile, time

HEAD='33fd16c6a316ad6653b64dbbf317d6140e84fb3d'
BASE='docs/tai-kb/unify-2023-2024-2026/'
PROGRAM='BOE-A-2026-24839'
MATRIX='org.xmind.ui.spreadsheet'
TREE='org.xmind.ui.tree.branch-aligned.left'
TABLE='org.xmind.ui.treetable.toptitle'
P=pathlib.Path
def digest(b):return hashlib.sha256(b).hexdigest()
def sid(*parts):return digest('\0'.join(str(p) for p in parts).encode())[:26]
def readj(p):return json.loads(p.read_text(encoding='utf-8'))
def jsons(d):return json.dumps(d,ensure_ascii=False,sort_keys=False,separators=(',',':'))
def savej(p,d):p.write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
def children(n):return n.get('children',{}).get('attached',[])
def plain(n):return n.get('notes',{}).get('plain',{}).get('content','')
def key_of(n):
    m=re.search(r'^ID de unidad: (.+)$',plain(n),re.M)
    return m.group(1).strip() if m else None
def walk(n):
    yield n
    for c in children(n):yield from walk(c)
def note(n,txt):
    n['notes']={'plain':{'content':txt},'html':{'content':{'paragraphs':[{'spans':[{'text':l}]} for l in txt.split('\n')]}}}
    n['ops']={'ops':[{'insert':txt}]}
    return n
def sub(n,kids):
    if kids:n['children']={'attached':kids}
    else:n.pop('children',None)
    return n
def style(id,level,structural=False,bold=False,align='left'):
    d=min(max(level,0),4)
    native=lambda x:x.upper()+'FF'
    return {'id':sid('style',id),'properties':{'fo:font-family':TYPO['family'][0],'fo:font-size':str(TYPO['sizeRem']*16),'fo:font-weight':str(TYPO['boldWeight'] if bold else TYPO['normalWeight']),'fo:font-style':'normal','fo:color':native(PAL['foreground']),'fo:text-align':align,'svg:fill':native(CONFIG['structuralBackground'] if structural else PAL['levels'][d]),'fill-pattern':'solid','border-line-color':native(PAL['borders'][d]),'border-line-pattern':'solid','border-line-width':'1'}}
def topic(id,title,kids=(),level=2,structural=False,href=None,notes=None):
    assert isinstance(title,str) and title.strip(),(id,title)
    t={'id':id,'class':'topic','title':title,'titleUnedited':False,'style':style(id,level,structural,structural)}
    sub(t,list(kids))
    if href:t['href']='xmind:#'+href
    if notes is not None:note(t,notes)
    return t
def theme(sheetid):
    t={'map':{'id':sid(sheetid,'map'),'properties':{'svg:fill':'#000000'}}}
    for l,name in enumerate(('centralTopic','mainTopic','subTopic','level3')):t[name]=style(sid(sheetid,name),l)
    return t
def sheet(id,title,root,kind):
    root['structureClass']=kind
    return {'id':id,'class':'sheet','title':title,'rootTopic':root,'theme':theme(id)}
def parse_units(source):
    result={};pathmap={}
    def rec(n,path):
        k=key_of(n)
        if k:
            assert k not in result,k
            result[k]=n;pathmap[k]=path;return
        for c in children(n):rec(c,path+[n['title']])
    rec(source['rootTopic'],[])
    return result,pathmap
def epub(path):
    for p in path:
        m=re.match(r'([IV]+\.\d+)\s',p)
        if m:return m.group(1)
    raise ValueError(path)
def find_repo(rel):
    p=REPO/rel
    if p.exists():return p
    p=REPO/rel.replace('/','__')
    if p.exists():return p
    raise FileNotFoundError(rel)
def opt_repo(rel):
    try:return find_repo(rel)
    except FileNotFoundError:return None
def repo_j(rel):return readj(find_repo(rel))
def read_sources():
    docs={}
    flat=list(REPO.glob('docs__tai-kb__*.md'))
    tree=list((REPO/'docs/tai-kb').glob('*.md'))
    for f in sorted(set(flat+tree)):
        name=f.name.split('__')[-1]
        if not name.startswith(('lote-','prospective-','retrospective-')):continue
        txt=f.read_text(encoding='utf-8')
        for m in re.finditer(r'^#{2,3}\s+(kb-[\w-]+|p-[\w-]+)\b[^\n]*\n(.*?)(?=^#{1,3}\s|\Z)',txt,re.M|re.S):
            block=m.group(2).strip()
            if block:docs.setdefault(m.group(1),[]).append({'file':'docs/tai-kb/'+name,'fragment':block[:2400]})
        for m in re.finditer(r'^- (kb-[\w-]+|p-[\w-]+):\s*(.+)$',txt,re.M):
            docs.setdefault(m.group(1),[]).append({'file':'docs/tai-kb/'+name,'fragment':m.group(2)[:1200]})
    return docs
def unit_note(k):
    u=UNITS[k];base=plain(u)
    original='\n'.join(f"{n['id']}  {n['title']}" for n in children(u))
    extra=[]
    for e in DOCS.get(k,[])[:2]:
        extra.append(e['file']+' · fragmento editorial NO certificado:\n'+e['fragment'])
    overlay=APPROVED.get(k)
    if overlay:extra.append('Selección APROBADO-01: '+str(overlay.get('disposition',''))+'\nAnclas: '+jsons(overlay.get('bodyAnchors',[])))
    if k in CAT:
        prog=CAT[k]['program2026'];extra.append(f"Catálogo: {prog['state']}; epígrafe candidato {prog.get('epigraph')}; peso activo {prog['activeWeight']}.")
    if k in NOVELTY:extra.append('Novedad de alcance: '+', '.join(NOVELTY[k])+'; prioridad curricular, no frecuencia histórica.')
    qref=LINKS.get(k,[])
    if qref:
        extra.append('Histórico teoría · relaciones candidatas (no son certificación):\n'+'\n'.join(f"{r['question']} · {r['role']} · {r['status']} · {r['answerStatus']}" for r in qref))
    return base+'\n\nV2: elaboración editorial de estudio, no texto literal oficial. IDs de unidad y raíz original conservados. No importable.\n\nHechos V1 (identidades de origen):\n'+original+('\n\n'+'\n\n'.join(extra) if extra else '')
def split_fact(k,n,level=3):
    """Split only explicit semicolon clauses, never discard text; original kept in note."""
    text=n['title']
    pieces=[x.strip() for x in text.split(';') if x.strip()]
    out=[]
    for i,part in enumerate(pieces):
        id=n['id'] if i==0 else sid(k,n['id'],'clause',i)
        # use an explicit short term before a colon as a header; don't split URLs or ratios
        m=re.match(r'^([^:]{2,43}):\s+(.+)$',part)
        if m and not re.search(r'https?|\d:\d',m.group(1)):
            label,body=m.groups()
            t=topic(id,label,[topic(sid(id,'value'),body,level=level+1)],level,True)
        else:t=topic(id,part,level=level)
        if i==0:note(t,'Texto V1 · '+n['id']+'\n'+text)
        out.append(t)
    return out
def visible_detail(k):
    """Select a genuinely different already persisted *candidate* sentence, not a new factual assertion.
    Suppress version-sensitive legal and CCN additions; exact input and source remain in notes.
    """
    if k in MATRICES or k in GRAPHS or k in {'kb-kimball-outrigger','kb-sql-trigger','kb-cpd-tia942','p-ai-oversight'} or k.startswith(('kb-ce-','kb-ley','kb-lo','kb-ens','kb-eni','kb-nti','kb-ccn','p-ccn','p-ai-act','p-ai-privacy','p-ai-ens')):return None
    if not DOCS.get(k):return None
    words=lambda s:set(re.findall(r'[\wÀ-ÿ]{3,}',s.casefold()))
    old=words(' '.join(t['title'] for t in children(UNITS[k])))
    for e in DOCS[k]:
        para=e['fragment'].split('\n\n')[0]
        for s in re.split(r'(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÜÑ])',para):
            s=s.strip()
            if not (45<=len(s)<=230) or 'http' in s or '|' in s or '\n' in s:continue
            if re.search(r'\b(?:fuente|distractor|pendiente|provisional|certific|plantilla|autoría|examen|UID|referencia|kb-|TAI|GSI|INAP|202[3-9]|vigente|históric|anul|propuesta)\w*\b',s,re.I):continue
            if not re.search(r'\b(?:de|del|la|el|los|las|un|una|para|con|no|que|en)\b',s,re.I):continue
            w=words(s)
            if len(w)>=6 and len(w&old)/len(w)<0.58:return {'text':s,'source':e['file'],'status':'editorial-candidate'}
    return None
def make_unit(k):
    u=UNITS[k];id=u['id'];t=topic(id,u['title'],level=1,structural=True,notes=unit_note(k))
    if k in MATRICES:
        m=MATRICES[k];cols=m['columns'];rows=[]
        t['extensions']=[{'provider':MATRIX,'content':[{'name':'columns','content':[{'name':'leading-column' if i==0 else 'column','content':v} for i,v in enumerate(cols)]}]}]
        for ri,row in enumerate(m['rows']):
            assert len(row)==len(cols)
            rid=sid(k,'matrix-row',ri)
            cs=[]
            for ci,v in enumerate(row[1:],1):
                cell=topic(sid(k,'matrix-cell',ri,ci),v,level=3);cell['labels']=[cols[ci]];cs.append(cell)
            rows.append(topic(rid,row[0],cs,level=2,structural=True))
        sub(t,rows);return t
    if k in GRAPHS:
        rows=[]
        for i,(l,vals) in enumerate(GRAPHS[k]):
            rid=sid(k,'graph-row',i)
            rows.append(topic(rid,l,[topic(sid(rid,j),v,level=3) for j,v in enumerate(vals)],level=2,structural=True))
        sub(t,rows);return t
    if k in TABLES:
        def curated_rows(values,path=(),level=3):
            rows=[]
            for i,v in enumerate(values):
                loc=path+(i,);rid=sid(k,'curated-table',*loc)
                if isinstance(v,str):rows.append(topic(rid,v,level=level))
                else:rows.append(topic(rid,v[0],curated_rows(v[1],loc,level+1),level=level,structural=True))
            return rows
        rows=curated_rows(TABLES[k])
    else:rows=[r for n in children(u) for r in split_fact(k,n)]
    det=DETAILS.get(k)
    if det:
        rows.append(topic(sid(k,'documented-detail'),'Detalle para revisar',[topic(sid(k,'documented-detail','text'),det['text'],level=4,notes=det['source']+' · candidato editorial; no validado de forma independiente')],level=3,structural=True))
    sub(t,rows);return t
def is_cert_answer(r):
    return r['answerStatus'].startswith('definitive') and bool(r.get('definitiveAnswer') or r.get('answer'))
def hist_note(q):
    text=[q['id'],'Grupo de examen: '+q['group'],'Estado: '+q['status'],'Respuesta registrada: '+str(q.get('answer'))+' · '+q['answerStatus'],'Conflicto de mapeo: '+str(q.get('correctMappingConflict')),'Fuente: '+jsons(q.get('literalRecord')),'No certifica vigencia ni correspondencia de unidad.']
    for occ in q.get('occurrences',[]):
        lines=[f"Modelo {occ.get('model')}: {occ['id']}",'UID: '+str(occ.get('uid')),'Enunciado: '+(occ.get('stem') or '[no disponible: no reconstruido]')]
        opts=occ.get('rawOptions') or {}
        lines += [f"{letter}) {v}" for letter,v in opts.items() if v]
        lines.append('Respuesta en banco: '+str(occ.get('bankAnswer'))+' · '+str(occ.get('bankAnswerStatus')))
        text.append('\n'.join(lines))
    return '\n\n'.join(text)
def ref_topic(k,where,label=None,notes=None):
    return topic(sid('ref',where,k),label or UNITS[k]['title'],level=2,href=UNITS[k]['id'],notes=(notes+'\n' if notes else '')+f"ID de unidad: {k}\nHoja de estudio: {LOC[k]['sheetTitle']}\nReferencia; no copia del contenido.")
def make_index(version):
    def rec(n,path):
        k=key_of(n)
        if k:return ref_topic(k,'index',notes='Selección original V1; consulta hoja de estudio.')
        id=n['id'];kid=[rec(c,path+[id]) for c in children(n)]
        out=topic(id,n['title'] if path else f'TAI 2026 · Teoría de mínimos {version}',kid,level=min(len(path),3),structural=True)
        return out
    root=rec(SOURCE['rootTopic'],[])
    note(root,'Índice de 163 unidades (117 históricas, 46 prospectivas; 48 referencias troncales de novedades incluyendo 2 unidades compartidas).\nAbre los enlaces de tema; si XMind no los resuelve, busca el nombre de la hoja indicado en las notas.\nBorrador editorial de estudio, sin certificación ni importación.\nFuente: TAI-KB-APROBADO-01 · '+HEAD)
    return sheet(SOURCE['id'],'00 · Índice',root,TREE)
def make_study():
    result=[]
    for ep, keys in GROUPS.items():
        normal=[k for k in keys if k not in MATRICES and k not in GRAPHS]
        ep_title=EP_LABEL[ep]
        if normal:
            shid=sid('sheet',ep)
            title=ep+' · '+ep_title
            # avoid duplicate epigraph ID: canonical hierarchy on index, study root derived
            root=topic(sid('root',ep),title,[make_unit(k) for k in normal],level=0,structural=True,notes='Tabla árbol nativa, unidades de este epígrafe. Los temas con matriz/gráfico tienen hoja propia.')
            for k in normal:LOC[k]={'sheetId':shid,'sheetTitle':title,'topicId':UNITS[k]['id'],'layout':'TreeTable'}
            result.append(sheet(shid,title,root,TABLE))
        for k in keys:
            if k not in MATRICES and k not in GRAPHS:continue
            title=ep+' · '+UNITS[k]['title']
            shid=sid('sheet',k)
            LOC[k]={'sheetId':shid,'sheetTitle':title,'topicId':UNITS[k]['id'],'layout':'Matrix' if k in MATRICES else 'Tree'}
            result.append(sheet(shid,title,make_unit(k),MATRIX if k in MATRICES else TREE))
    return result
def order_keys(keys):
    return [k for k in UNITS if k in set(keys)]
def route(id,name,keys,desc):
    keys=list(dict.fromkeys(keys))
    for k in keys:assert k in UNITS
    return {'id':id,'name':name,'keys':keys,'description':desc,'status':'editorial-candidate-not-active','activeWeight':None}
def groups_for(k,year=None):
    return sorted(set(r['group'] for r in LINKS.get(k,[]) if r['role']=='direct' and r['status']=='ordinary' and (year is None or r['year']==year)))
def make_routes():
    hist=[k for k in UNITS if groups_for(k)]
    rr=[route('fundamental','Temario fundamental · histórico candidato',hist,'Unidades con vínculo directo a grupo ordinario de teoría; no incluye distractores aislados. Frecuencia histórica no certifica corrección, vigencia o peso activo.')]
    for year in YEARS:
        rr.append(route(str(year),f'Preguntas de examen · {year}',[k for k in UNITS if groups_for(k,year)],'Grupos ordinarios directos de teoría; A/B deduplicados. No incluye reservas/alternativas por sí mismas.'))
    rr.append(route('frequency','Repaso por frecuencia histórica',sorted(hist,key=lambda k:(-len(groups_for(k)),list(UNITS).index(k))),'Orden editorial por número de grupos directos ordinarios de teoría; sin peso activo.'))
    # strict historical evidence, NOT current-certified
    strict=[k for k in hist if any(r['strictHistorical'] for r in LINKS[k] if r['role']=='direct' and r['status']=='ordinary')]
    rr.append(route('strict','Repaso · evidencia histórica más firme',strict,'Al menos una relación directa ordinaria con respuesta etiquetada definitiva, enunciado disponible y sin conflicto; no equivale a certificar vigencia/correspondencia.'))
    rr.append(route('novelty','Novedades 2026 · nueve módulos',order_keys(NOVELTY),'Las 48 referencias troncales del plan. No generan frecuencia por ausencia de preguntas.'))
    rr.append(route('review','Revisión · fuentes, vigencia y plantillas',order_keys(UNITS),'Las 163 son candidatas editoriales; todos los pesos activos siguen sin asignar.'))
    rr.append(route('reserve','Reservas y anuladas · archivo',order_keys([k for k,links in LINKS.items() if any(r['status'] in ('reserve','annulled') for r in links)]),'Solo archivo; no aumenta frecuencia ordinaria ni prioridad activa.'))
    return rr
def make_route_sheet(routes):
    nodes=[]
    for r in routes:
        refs=[ref_topic(k,'route:'+r['id'],label=(f"{len(groups_for(k))} · {UNITS[k]['title']}" if r['id']=='frequency' else None)) for k in r['keys']]
        nodes.append(topic(sid('route',r['id']),r['name']+f" ({len(refs)})",refs,level=1,structural=True,notes=r['description']))
    # Nine module breakdown is another set of references, not another body.
    mods=[]
    for m in APPROVAL['novelty']['modules']:
        mods.append(topic(sid('module',m['id']),m['id']+' · '+m['title'],[ref_topic(k,'module:'+m['id']) for k in m['core']],level=2,structural=True,notes='Referencias núcleo. Fuente de módulo: '+jsons(m['sources'])+'\n'+m['verification']))
    nodes.append(topic(sid('node','modules'),'Novedades · detalle por módulo',mods,level=1,structural=True))
    return sheet(sid('sheet','routes'),'V3 · Recorridos',topic(sid('root','routes'),'Recorridos virtuales · TAI 2026',nodes,level=0,structural=True,notes='Referencias por ID. No duplican el contenido. No activar rutas oficiales hasta superar los controles de vigencia y respuestas.'),TREE)
def make_cards():
    out=[]
    for block in children(SOURCE['rootTopic']):
        bid=block['title'].split(' · ')[0]
        keys=[k for k,p in PATHS.items() if block['title'] in p]
        heads=[]
        for ep in GROUPS:
            epkeys=[k for k in keys if epub(PATHS[k])==ep]
            if not epkeys:continue
            qs=[]
            for k in epkeys:
                q,a=CARDS[k]
                qs.append(topic(sid('card',k),q,level=2,href=UNITS[k]['id'],notes='RESPUESTA (abre notas después de recordar)\n'+a+'\n\nFicha editorial original, no pregunta oficial.\nID: '+k+'\nHoja: '+LOC[k]['sheetTitle']+'\nNo certificada.'))
            heads.append(topic(sid('card-group',ep),ep+' · '+EP_LABEL[ep],qs,level=1,structural=True))
        out.append(sheet(sid('cards',bid),f'V3 · Fichas {bid}',topic(sid('cards-root',bid),'Recuperación activa · '+block['title'],heads,level=0,structural=True,notes='Lee el enunciado e intenta recordar la respuesta; luego abre las notas. El enlace remite a la única unidad de teoría. No es el modo Flashcards propietario de XMind.'),TREE))
    return out
def make_questions():
    out=[]
    for y in YEARS:
        parts=[]
        for role,lab in [('ordinary','Ordinarias'),('reserve','Reservas'),('annulled','Anuladas')]:
            qs=[]
            for q in QUESTIONS:
                if q['year']!=y or q['status']!=role or q['id'] not in QLINK:continue
                refs=[]
                for k,r in QLINK[q['id']]:
                    refs.append(ref_topic(k,'q:'+q['id']+':'+r,label=('Directa · ' if r=='direct' else 'Alternativa · ' if r=='alternative' else 'Anulada · ' if r=='annulled' else 'Relacionada · ')+UNITS[k]['title']))
                n=q['id'].rsplit(':',1)[-1]
                flag=' · ⚠' if not is_cert_answer(q) or q.get('correctMappingConflict') or not any(o.get('stem') for o in q['occurrences']) else ''
                qs.append(topic(sid('history',q['group']),f"Pregunta {n}{flag}",refs,level=2,structural=True,notes=hist_note(q)))
            if qs:parts.append(topic(sid('history-group',y,role),lab+f' ({len(qs)})',qs,level=1,structural=True))
        out.append(sheet(sid('history-sheet',y),f'V3 · Examen {y}',topic(sid('history-root',y),f'Preguntas históricas de teoría · {y}',parts,level=0,structural=True,notes='Solo grupos con vinculación a estas 163 unidades; se conserva un grupo, modelos A/B en notas. ⚠ indica plantilla provisional, enunciado ausente o conflicto. Las preguntas no disponibles no se reconstruyen.'),TREE))
    return out
def package(path,sheets,version):
    metadata={'creator':{'name':'AstroXmind','version':'1.0'},'activeSheetId':sheets[0]['id'],'dataStructureVersion':'3','layoutEngineVersion':'5'}
    manifest={'file-entries':{'content.json':{},'metadata.json':{}}}
    with zipfile.ZipFile(path,'w',compression=zipfile.ZIP_DEFLATED,compresslevel=9) as z:
        for name,obj in [('content.json',sheets),('metadata.json',metadata),('manifest.json',manifest)]:
            info=zipfile.ZipInfo(name,date_time=(2026,12,28,12,0,0));info.compress_type=zipfile.ZIP_DEFLATED
            z.writestr(info,jsons(obj).encode('utf-8'),compresslevel=9)
def verify(path,version):
    with zipfile.ZipFile(path) as z:
        assert z.testzip() is None
        assert set(z.namelist())=={'content.json','metadata.json','manifest.json'}
        sheets=json.loads(z.read('content.json'));md=json.loads(z.read('metadata.json'));mf=json.loads(z.read('manifest.json'))
    assert md['activeSheetId']==sheets[0]['id']
    assert set(mf['file-entries'])=={'content.json','metadata.json'}
    ids={};links=[];unit_seen=[];types=collections.Counter()
    for s in sheets:
        assert s['id'] not in ids
        ids[s['id']]=s
        root=s['rootTopic'];typ=root['structureClass'];types[typ]+=1
        for t in walk(root):
            assert t['id'] not in ids,(s['title'],t['id'],t['title'])
            ids[t['id']]=t
            if t['id'] in ORIGINAL_UNIT_IDS:unit_seen.append(t['id'])
            if 'href' in t:
                assert t['href'].startswith('xmind:#')
                links.append(t['href'][7:])
            if typ==MATRIX and t==root:
                cols=t['extensions'][0]['content'][0]['content']
                labels=[e['content'] for e in cols[1:]]
                assert len(set(labels))==len(labels)
                for row in children(root):
                    assert [c['labels'][0] for c in children(row)]==labels
    assert set(unit_seen)==ORIGINAL_UNIT_IDS and len(unit_seen)==163
    assert len(set(links)-ids.keys())==0,(set(links)-ids.keys())
    for k,u in UNITS.items():
        n=ids[u['id']]
        assert n['title']==u['title'] and 'ID de unidad: '+k in plain(n)
        # fact text and ID remain recoverable in the canonical unit note.
        assert all(f"{f['id']}  {f['title']}" in plain(n) for f in children(u)),k
        assert kids_nonempty(n),k
    if version=='V3':
        assert all(sid('card',k) in ids for k in UNITS)
        assert all((sid('history',q['group']) in ids) for q in QUESTIONS if q['id'] in QLINK)
        for k,(q,a) in CARDS.items():
            n=ids[sid('card',k)]
            assert n['title']==q and a in plain(n) and n['href']=='xmind:#'+UNITS[k]['id']
        for route_ in ROUTES:
            n=ids[sid('route',route_['id'])]
            assert len(children(n))==len(route_['keys'])
            assert [c['href'][7:] for c in children(n)]==[UNITS[k]['id'] for k in route_['keys']]
    return {'file':path.name,'sha256':digest(path.read_bytes()),'bytes':path.stat().st_size,'sheets':len(sheets),'types':dict(types),'topics':len(ids)-len(sheets),'references':len(links),'units':len(unit_seen),'zipCRC':'pass','internalReferenceResolution':'pass','clientPhysicalTest':'not-run'}
def kids_nonempty(n):return len(children(n))>0

if __name__=='__main__':
    ap=argparse.ArgumentParser()
    ap.add_argument('--v1',required=True,type=P);ap.add_argument('--repo',required=True,type=P);ap.add_argument('--output',required=True,type=P)
    ap.add_argument('--curated',type=P,default=P(__file__).parent)
    args=ap.parse_args();REPO=args.repo;OUT=args.output;OUT.mkdir(parents=True,exist_ok=True)
    t0=time.monotonic()
    with zipfile.ZipFile(args.v1) as z:
        assert z.testzip() is None
        SOURCE=json.loads(z.read('content.json'))[0]
    UNITS,PATHS=parse_units(SOURCE);ORIGINAL_UNIT_IDS={u['id'] for u in UNITS.values()}
    assert len(UNITS)==len(ORIGINAL_UNIT_IDS)==163
    with (args.curated/'cards.tsv').open(encoding='utf-8') as f:CARDS={k:(q,a) for k,q,a in csv.reader(f,delimiter='\t')}
    MATRICES=readj(args.curated/'matrices.json');GRAPHS=readj(args.curated/'graphs.json');TABLES=readj(args.curated/'tables.json')
    assert set(CARDS)==set(UNITS);assert not(set(MATRICES)&set(GRAPHS));assert not(set(TABLES)&(set(MATRICES)|set(GRAPHS)));assert set(MATRICES)|set(GRAPHS)|set(TABLES)<=set(UNITS)
    CONFIG=repo_j('config/profiles/device-tcl.json');PAL=CONFIG['profiles']['contrast'];TYPO=CONFIG['typography']
    APPROVAL=repo_j(BASE+'aprobado-01.json');APPROVED={a['key']:a for a in APPROVAL['history']+APPROVAL['addedMargin']}
    CAT={u['key']:u for i in range(1,5) for u in repo_j(BASE+f'catalog-0{i}.json')}
    assert len(CAT)==786
    EP_LABEL=repo_j(BASE+'catalog-index.json')['programEpigraphs']
    GROUPS=collections.defaultdict(list)
    for k,p in PATHS.items():GROUPS[epub(p)].append(k)
    NOVELTY=collections.defaultdict(list)
    for m in APPROVAL['novelty']['modules']:
        for k in m['core']:NOVELTY[k].append(m['id'])
    assert len(NOVELTY)==48 and set(NOVELTY)<=set(UNITS)
    assert all(CAT[k]['program2026']['state'] not in ('deprecated','out-of-syllabus') for k in UNITS if k in CAT)
    YEARS=(2023,2024,2026);QUESTIONS=[q for y in YEARS for q in repo_j(BASE+f'questions-{y}.json') if ':primera parte:' in q['id']]
    assert len(QUESTIONS)==255 and len({q['group'] for q in QUESTIONS})==255
    LINKS=collections.defaultdict(list);QLINK=collections.defaultdict(list)
    qbyid={q['id']:q for q in QUESTIONS}
    # Use catalog relationships (role/status) only; preserve A/B grouped and conflicting.
    for k in UNITS:
        if k not in CAT:continue
        for l in CAT[k]['links']:
            q=qbyid.get(l['question'])
            if not q:continue
            r=l['role']
            row={'question':q['id'],'group':q['group'],'year':q['year'],'role':r,'status':q['status'],'answerStatus':q['answerStatus'],'mappingConflict':q['correctMappingConflict'],'stemAvailable':any(bool(o.get('stem')) for o in q['occurrences']),'activeWeight':None,'strictHistorical':is_cert_answer(q) and not q['correctMappingConflict'] and any(bool(o.get('stem')) for o in q['occurrences'])}
            if row not in LINKS[k]:LINKS[k].append(row)
            if (k,r) not in QLINK[q['id']]:QLINK[q['id']].append((k,r))
    assert all(r['activeWeight'] is None for rows in LINKS.values() for r in rows)
    # Documented snippets: original exact fragment in unit notes, distinct short supplements as candidate.
    DOCS=read_sources()
    DETAILS={k:v for k in UNITS if (v:=visible_detail(k))}
    LOC={};STUDY=make_study();assert len(LOC)==163
    ROUTES=make_routes()
    v2=[make_index('V2')]+STUDY
    v3=[make_index('V3')]+copy.deepcopy(STUDY)+[make_route_sheet(ROUTES)]+make_cards()+make_questions()
    names=['TAI-2026-Teoria-Minimos-V2.xmind','TAI-2026-Teoria-Minimos-V3.xmind']
    files=[OUT/x for x in names]
    package(files[0],v2,'V2');package(files[1],v3,'V3')
    results=[verify(files[0],'V2'),verify(files[1],'V3')]
    # Deterministic byte for byte build, then remove temporary outputs.
    for sh,p,v in [(v2,files[0],'V2'),(v3,files[1],'V3')]:
        tmp=OUT/(p.stem+'.repeat.xmind');package(tmp,sh,v);assert tmp.read_bytes()==p.read_bytes();tmp.unlink()
    all_links=[r for rows in LINKS.values() for r in rows]
    linked=[q for q in QUESTIONS if q['id'] in QLINK]
    direct=[q for q in linked if any(r=='direct' for k,r in QLINK[q['id']])]
    strict=[q for q in direct if q['status']=='ordinary' and is_cert_answer(q) and not q['correctMappingConflict'] and any(o.get('stem') for o in q['occurrences'])]
    unitmap={k:{'title':u['title'],'v1TopicId':u['id'],'epigraph':epub(PATHS[k]),'originalPath':PATHS[k],'originalFactIds':[n['id'] for n in children(u)],'location':LOC[k],'historicalLinks':LINKS[k],'noveltyModules':NOVELTY.get(k,[]),'sourceFragments':[e['file'] for e in DOCS.get(k,[])[:2]],'reviewSupplement':DETAILS.get(k),'activeWeight':None} for k,u in UNITS.items()}
    savej(OUT/'unit-map.json',{'status':'editorial-not-importable','sourceCommit':HEAD,'program':PROGRAM,'units':unitmap})
    savej(OUT/'routes.json',{'status':'editorial-not-active','program':PROGRAM,'routes':ROUTES,'moduleReferences':APPROVAL['novelty']['modules'],'production':False})
    summary={'task':'TAI-MINIMOS-V2-V3-LITE','date':'2026-12-28','status':'candidate-built-structurally-validated','sourceCommit':HEAD,'sourceV1SHA256':digest(args.v1.read_bytes()),'unitCount':len(UNITS),'historyUnits':len(set(UNITS)&set(CAT)),'prospectiveUnits':len([k for k in UNITS if k.startswith('p-')]),'noveltyCore':len(NOVELTY),'noveltyExtensionOutsideScope':sum(len(m['extension']) for m in APPROVAL['novelty']['modules']),'epigraphCount':len(GROUPS),'programEpigraphsOf34':len(GROUPS),'layouts':dict(collections.Counter(v['layout'] for v in LOC.values())),'curatedTreeTables':len(TABLES),'unitsWithSourceExcerpt':sum(bool(DOCS.get(k)) for k in UNITS),'visibleSourceSupplement':len(DETAILS),'flashcards':len(CARDS),'historicalTheoryGroupsTotal':len(QUESTIONS),'historicalLinkedGroups':len(linked),'historicalDirectGroups':len(direct),'historicalDirectOrdinaryGroups':sum(q['status']=='ordinary' for q in direct),'historicalDirectOrdinaryStricterEvidence':len(strict),'historicalLinks':len(all_links),'historicalLinkedByStatus':dict(collections.Counter(q['status'] for q in linked)),'linkedWithoutStem':sum(not any(o.get('stem') for o in q['occurrences']) for q in linked),'linkedNonDefinitive':sum(not is_cert_answer(q) and q['status']!='annulled' for q in linked),'linkedMappingConflict':sum(bool(q['correctMappingConflict']) for q in linked),'routes':{r['id']:len(r['keys']) for r in ROUTES},'activeWeightsAssigned':0,'tests':{'exact163IDs':'pass','all48NoveltyCore':'pass','catalogJoin':'pass','originalFactTextAndIdInNotes':'pass','matrixColumns':'pass','historyGroupDedup':'pass','routesAndCardReferences':'pass','deterministicZipByteEquality':'pass','uiXMindOpenSave':'not-run','independentOfficialSourceRecertification':'not-run'},'outputs':results,'durationSeconds':round(time.monotonic()-t0,3),'production':False,'paidApi':False,'delegatedToCodex':False}
    savej(OUT/'report.json',summary)
    print(json.dumps(summary,ensure_ascii=False,indent=2))
