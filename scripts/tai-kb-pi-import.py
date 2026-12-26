#!/usr/bin/env python3
"""Offline PI staging from official PDF bytes. Requires existing Poppler CLI, no Python dependencies."""
import argparse, collections, hashlib, importlib.util, json, re, subprocess, tempfile, zipfile
from pathlib import Path

spec = importlib.util.spec_from_file_location('consolidate', Path(__file__).with_name('tai-kb-consolidate.py'))
core = importlib.util.module_from_spec(spec); spec.loader.exec_module(core)
SECTIONS = ('primera parte', 'supuesto i', 'supuesto ii')
EXPECTED = [(s,r,n) for s in SECTIONS for r in (False,True) for n in range(1,(5 if s==SECTIONS[0] else 3) +1 if r else (50 if s==SECTIONS[0] else 12)+1)]
def norm(s): return ' '.join(s.split())
def sha(data): return hashlib.sha256(data).hexdigest()
def digest(value): return sha(json.dumps(value,ensure_ascii=False,separators=(',',':'),sort_keys=True).encode())
def text(pdf): return subprocess.check_output(['pdftotext','-layout',str(pdf),'-']).decode('utf-8')
def pictures(pdf):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(['pdfimages','-png',str(pdf),str(Path(tmp)/'img')],check=True)
        return [sha(p.read_bytes()) for p in sorted(Path(tmp).glob('img-*.png'))]
def key(q): return q['section'],q['reserve'],q['number']
def fingerprint(q): return digest([norm(q['stem']),[norm(q['options'][l]) for l in core.LETTERS]])
def parse_questions(pdf):
    sections={}; qs=[]; current=None; section=None; reserve=False; field=None
    def flush():
        nonlocal current
        if current:
            assert list(current['options'])==list(core.LETTERS), (pdf,key(current),current['options'])
            current['stem']='\n'.join(current['stem']).strip()
            current['options']={k:'\n'.join(v).strip() for k,v in current['options'].items()}
            assert current['stem'] and all(current['options'].values()), (pdf,key(current))
            qs.append(current); current=None
    for page,raw in enumerate(text(pdf).split('\f'),1):
        for line in raw.splitlines():
            s=line.strip()
            if not s or re.fullmatch(r'20\d\d\s+-\s+TAI-P.*Página\s+\d+\s+de\s+\d+',s): continue
            if s.lower() in SECTIONS:
                flush(); section=s.lower(); reserve=False; sections[section]=[]; continue
            if s.lower()=='preguntas de reserva':
                flush(); reserve=True; continue
            m=re.match(r'^(\d+)\.\s+(.+)$',line)
            if m:
                flush(); assert section; current={'section':section,'reserve':reserve,'number':int(m[1]),'page':page,'stem':[m[2]],'options':{}}; field='stem'; continue
            if current is None:
                assert section, (pdf,page,s)
                sections[section].append(s); continue
            # 2023 prints some a/b and c/d pairs in two columns; preserve each literal.
            if re.match(r'^\s+[abcd]\)\s+',line):
                chunks=re.split(r'\s{2,}(?=[bcd]\)\s+)',s)
                for chunk in chunks:
                    m=re.match(r'^([abcd])\)\s+(.+)$',chunk); assert m,(pdf,key(current),chunk)
                    field=m[1]; assert field not in current['options'], (pdf,key(current),field)
                    current['options'][field]=[m[2]]
            else:
                target=current['stem'] if field=='stem' else current['options'][field]
                # Drop page-layout left padding, retain raw PDF as authoritative for code/figures.
                target.append(s)
    flush()
    assert [key(q) for q in qs]==EXPECTED,(pdf,[key(q) for q in qs])
    return qs, sections
def parse_answers(pdf):
    raw=text(pdf)
    assert 'Promoción Interna' in raw and ('PLANTILLA DEFINITIVA' in raw or 'PLANTILLA PROVISIONAL' in raw),pdf
    cols=[[],[]]
    for line in raw.splitlines():
        # Both columns start at fixed positions, preserving the independent section state.
        if len(line)<68: cols[0].append(line.strip())
        else:
            cols[0].append(line[:68].strip()); cols[1].append(line[68:].strip())
    result={}
    for col in cols:
        section=None; reserve=False
        for line in col:
            if line.lower() in SECTIONS: section=line.lower();reserve=False;continue
            if line.lower()=='preguntas de reserva': reserve=True; continue
            if not section or not line: continue
            m=re.fullmatch(r'(\d+)\.\s+([abcd]|ANULADA)(?:\s+(MODIFICADA))?',line)
            assert m,(pdf,line)
            k=(section,reserve,int(m[1])); assert k not in result
            result[k]={'answer':None if m[2]=='ANULADA' else m[2],'mark':'annulled' if m[2]=='ANULADA' else 'modified' if m[3] else 'normal','literal':line}
    assert set(result)==set(EXPECTED),(pdf,len(result),set(EXPECTED)-set(result))
    return result
def load_bank(path):
    return core.load(path)
def run(source_dir, downloads, bank_path, kb_dir, output, libre_zip=None):
    output.mkdir(parents=True,exist_ok=True)
    sources=core.load(downloads)
    lookup={}
    for s in sources:
        assert s['file'] and s['http']=='200',s
        p=source_dir/s['file']; assert p.read_bytes().startswith(b'%PDF-') and sha(p.read_bytes())==s['sha256']
        lookup[(int(s['year']),s['label'].lower())]=s
    exams=[]; groups=collections.defaultdict(list); by_year={}
    for year in (2026,2024,2023):
        models={'2026':['A','B'],'2024':['A','B'],'2023':['single']}[str(year)]
        for model in models:
            suffix='' if model=='single' else ' '+model.lower()
            qsrc=lookup[(year,'cuestionario'+(' único' if model=='single' else suffix))]
            asrc=lookup[(year,'definitiva'+suffix)]
            psrc=lookup.get((year,'provisional'+suffix))
            qs,contexts=parse_questions(source_dir/qsrc['file'])
            ans=parse_answers(source_dir/asrc['file'])
            provisional=parse_answers(source_dir/psrc['file']) if psrc else {}
            exam_id=f'Interna-{year}-PI-{model}'
            for q in qs:
                k=key(q); a=ans[k]; p=provisional.get(k)
                q['id']=f'{exam_id}:{k[0]}:{int(k[1])}:{k[2]}'
                q['uid']=core.uid(exam_id,q);q['answer']=a['answer'];q['answer_status']='annulled' if not a['answer'] else 'definitive'
                q['answer_mark']=a['mark'];q['answer_evidence']=a['literal'];q['provisional_answer']=p['answer'] if p else None
                q['provisional_compared']=p is not None
                q['duplicate_group']=fingerprint(q);q['review_required']=True;q['historicalCode']=None
                groups[q['duplicate_group']].append(q['id'])
            exam={'exam_id':exam_id,'year':year,'model':model,'turn':'promotion-interna','source':qsrc['file'],'answer_source':asrc['file'],'contexts':contexts,'embeddedImageHashes':pictures(source_dir/qsrc['file']),'questions':qs}
            exams.append(exam);by_year.setdefault(year,[]).append(exam)
    assert len({q['uid'] for e in exams for q in e['questions']})==425
    staged={'status':'official-pdf-extracted-structural-audit-not-visual-certification','exams':exams,'duplicate_groups':dict(groups),'dedup_scope':'normalized-text-ordered-options; context not included','sources':sources}
    core.write(output/'bank-pi.json',staged)
    old=load_bank(bank_path)
    old_index={q['id']:q for e in old['exams'] if e['exam_id'].startswith('Libre-') for q in e['questions']}
    old_matches=collections.defaultdict(list)
    old_exams={e['exam_id']:e for e in old['exams'] if e['exam_id'].startswith('Libre-')}
    old_images={}
    if libre_zip:
        with zipfile.ZipFile(libre_zip) as z, tempfile.TemporaryDirectory() as tmp:
            for eid,e in old_exams.items():
                if any(eid.startswith(f'Libre-{y}-') for y in (2023,2024,2026)):
                    pdf=Path(tmp)/'libre.pdf';pdf.write_bytes(z.read(e['source']))
                    old_images[eid]=pictures(pdf)

    for year in (2026,2024,2023):
        for q in core.load(kb_dir/f'consolidated-{year}.json')['questions']:
            for occ in q['occurrences']:
                raw=old_index[occ['id']]
                old_matches[fingerprint(raw)].append((year,q,raw))
    historical=core.load(kb_dir/'consolidated-historical.json')
    old_units={u['unit']:u for u in historical['units']}
    canonical={u['unit']:u for u in core.load(kb_dir/'canonical-03.json')['units']}
    reports=[]; frequency_rows=[]; unresolved=[]; used_hashes=set()
    for year,es in by_year.items():
        a=es[0]; b=es[1] if len(es)>1 else None
        bmap=collections.defaultdict(list)
        if b:
            for q in b['questions']: bmap[(q['section'],q['reserve'],fingerprint(q))].append(q)
        context_match={s:norm(' '.join(a['contexts'][s]))==norm(' '.join(b['contexts'][s])) for s in SECTIONS} if b else {}
        image_equal=a['embeddedImageHashes']==b['embeddedImageHashes'] if b else None
        rows=[]; seen_b=set(); counts=collections.Counter()
        for q in a['questions']:
            occ=[q]; match='single-model' if b is None else 'unresolved'
            if b:
                candidates=bmap[(q['section'],q['reserve'],fingerprint(q))]
                if len(candidates)==1 and candidates[0]['id'] not in seen_b:
                    r=candidates[0];occ.append(r);seen_b.add(r['id'])
                    match='exact-text' if context_match[q['section']] and (q['section']==SECTIONS[0] or image_equal) else 'context-review'
                    if q['answer']!=r['answer']: match='answer-conflict'
            counts[match]+=1
            if match in ('unresolved','context-review','answer-conflict'): unresolved.append(q['id'])
            answer=q['answer']; relation_sets=collections.defaultdict(list); hits=[]
            # Reuse identical questions with same answer; practical also requires
            # identical scenario text and same ordered raster image hashes from original Libre PDF.
            context_hits=[]
            if answer and match in ('exact-text','single-model'):
                for hy,h,raw in old_matches.get(fingerprint(q),[]):
                    if raw['answer']!=answer or h['correct']!=answer: continue
                    if q['section']==SECTIONS[0]:
                        if raw['section']!=SECTIONS[0]: continue
                    else:
                        eid=raw['id'].split(':',1)[0]
                        if hy!=year or eid not in old_images or raw['section']==SECTIONS[0] or old_images[eid]!=a['embeddedImageHashes']: continue
                        prior=old_exams[eid]['contexts'].get(raw['section'],[])
                        if not prior or norm(' '.join(prior))!=norm(' '.join(a['contexts'][q['section']])): continue
                        context_hits.append(raw['id'])
                    hits.append(raw['id'])
                    for o in h['options']:
                        if o['units']: relation_sets[o['letter']].append(set(o['units']))
            options=[]
            for l in core.LETTERS:
                evidence=relation_sets[l]
                # Require agreement among nonempty existing relations, do not invent missing distractors.
                units=sorted(set.intersection(*evidence)) if evidence else []
                origin='unscored' if answer is None else 'direct' if l==answer else 'alternative'
                options.append({'letter':l,'origin':origin,'mark':'DIRECT' if l==answer else 'ALT-'+l.upper() if answer else 'UNSCORED','units':units})
            has_direct=any(o['units'] for o in options if o['origin']=='direct')
            if has_direct: counts['reusedDirect']+=1
            if hits: counts['literalReuseQuestions']+=1
            if context_hits: counts['practicalContextReuse']+=1
            if answer is None:
                counts['annulled']+=1
                assert not any(o['units'] for o in options)
            if any(o['units'] for o in options): frequency_rows.append({'year':year,'reserve':q['reserve'],'options':options})
            row={'occurrences':[o['id'] for o in occ],'uids':[o['uid'] for o in occ],'section':q['section'],'reserve':q['reserve'],'match':match,'answer':answer,'answer_mark':q['answer_mark'],'hash':fingerprint(q),'reuseEvidence':sorted(set(hits)),'contextAndImageReuseEvidence':sorted(set(context_hits)),'options':options,'directCandidate':has_direct}
            rows.append(row);used_hashes.add(row['hash'])
        missing_b=[q['id'] for q in b['questions'] if q['id'] not in seen_b] if b else []
        report={'year':year,'modelOccurrences':sum(len(e['questions']) for e in es),'contextTextEqual':context_match,'embeddedImagesEqual':image_equal,'counts':dict(counts),'unpairedB':missing_b,'questions':rows}
        reports.append(report)
    units=core.frequency(frequency_rows,{},canonical)
    # Frequencies by year and turn, separate from the preexisting Libre record.
    for u in units:
        u['byYear']={}
        for year in by_year:
            one=core.frequency([q for q in frequency_rows if q['year']==year],{},canonical)
            found=next((x for x in one if x['unit']==u['unit']),{})
            u['byYear'][str(year)]={k:found.get(k,0) for k in ('directOrdinary','directReserve','alternativeOrdinary','alternativeReserve')}
        old_u=old_units[u['unit']]
        u['librePrior']={k:old_u[k] for k in ('directOrdinary','directReserve','alternativeOrdinary','alternativeReserve')}
        u['combinedByTurn']={k:old_u[k]+u[k] for k in u['librePrior']}
    # No new route is certified merely because the same literal question was found.
    def routes(rows, prefix):
        direct=sorted({u for q in rows for o in q['options'] if o['origin']=='direct' for u in o['units']})
        expanded=sorted({u for q in rows for o in q['options'] for u in o['units']})
        return [{'name':prefix,'candidates':direct,'verified':[]},{'name':prefix+' expandido','candidates':expanded,'verified':[]}]
    rs=routes(frequency_rows,'Preguntas promoción interna')
    for year in by_year: rs+=routes([q for q in frequency_rows if q['year']==year],f'Preguntas {year} promoción interna')
    combined=[]
    for route in historical['routes']:
        pi=rs[0 if 'expandido' not in route['name'] else 1]
        combined.append({'name':route['name'],'candidateUnion':sorted(set(route['candidates'])|set(pi['candidates'])),'verifiedUnchanged':route['verified']})
    for year in by_year:
        libre=core.load(kb_dir/f'consolidated-{year}.json')['routes']
        pi=routes([q for q in frequency_rows if q['year']==year],f'Preguntas {year} promoción interna')
        for lr,pr in zip(libre,pi):
            combined.append({'name':lr['name'],'candidateUnion':sorted(set(lr['candidates'])|set(pr['candidates'])),'verifiedUnchanged':lr['verified']})
    old_hashes=set(old_matches)
    audit={'crossTurnTextIdentity':{'piTextHashes':len(used_hashes),'libreTextHashes':len(old_hashes),'intersection':len(old_hashes&used_hashes),'union':len(old_hashes|used_hashes),'contextNotIncluded':True},'status':'partial-knowledge-reuse-no-canonical-certification','bankSha256':sha(Path(bank_path).read_bytes()),'years':reports,'uniqueOrderedTextHashes':len(used_hashes),'unresolvedA':unresolved,'units':units,'routes':rs,'combinedCandidates':combined,'frequencyPolicy':'paired A/B counts once, annulled excluded, unmatched or context-review not linked, cross-turn identity dates retained; literal reuse with same answer; practical requires same exam year, scenario text and extracted image hashes','libreZipSha256':sha(Path(libre_zip).read_bytes()) if libre_zip else None}
    core.write(output/'audit-pi.json',audit)
    print(json.dumps({'years':[{k:v for k,v in r.items() if k!='questions'} for r in reports],'units':len(units),'routes':[(r['name'],len(r['candidates'])) for r in rs],'unresolved':len(unresolved)},ensure_ascii=False,indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    for a in ('sources','downloads','bank','kb','output'): p.add_argument('--'+a,type=Path,required=True)
    p.add_argument('--libre-zip',type=Path);a=p.parse_args();run(a.sources,a.downloads,a.bank,a.kb,a.output,a.libre_zip)
