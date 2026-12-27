#!/usr/bin/env python3
"""Overlay human-reviewed candidate relations on audited PI bank, never production."""
import argparse, collections, csv, hashlib, importlib.util, json, re
from pathlib import Path

spec=importlib.util.spec_from_file_location('core',Path(__file__).with_name('tai-kb-consolidate.py'))
core=importlib.util.module_from_spec(spec);spec.loader.exec_module(core)
FIELDS=('directOrdinary','directReserve','alternativeOrdinary','alternativeReserve')
def digest(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def fingerprint(q):
    val=[' '.join(q['stem'].split()),[' '.join(q['options'][l].split()) for l in core.LETTERS]]
    return hashlib.sha256(json.dumps(val,ensure_ascii=False,separators=(',',':'),sort_keys=True).encode()).hexdigest()
def shortkey(q):
    section={'primera parte':'p','supuesto i':'s1-','supuesto ii':'s2-'}[q['section']]
    return section+('r' if q['reserve'] else '')+str(q['number'])
def route(rows,name):
    direct={u for q in rows for o in q['options'] if o['origin']=='direct' for u in o['units']}
    allunits=direct|{u for q in rows for o in q['options'] if o['origin']=='alternative' for u in o['units']}
    return [{'name':name,'candidates':sorted(direct),'verified':[]},{'name':name+' expandido','candidates':sorted(allunits),'verified':[]}]
def sums(u): return {k:u.get(k,0) for k in FIELDS}
def main(a):
    original=core.load(a.audit);bank=core.load(a.bank);hist=core.load(a.kb/'consolidated-historical.json')
    known={u['unit']:u for u in hist['units']}
    canonical={u['unit']:u for u in core.load(a.kb/'canonical-03.json')['units']}
    raw=core.bank_index(bank,{e['exam_id'] for e in bank['exams']});assert len(raw)==425
    assert all(q['uid']==raw[q['id']]['uid'] for e in bank['exams'] for q in e['questions'])
    previous_evidence=collections.defaultdict(list)
    for yr in (2026,2024,2023):
        data=core.load(a.kb/f'consolidated-{yr}.json')
        for q in data['questions']:
            for o in q['options']:
                for u in o['units']:
                    if len(previous_evidence[u])<3:
                        previous_evidence[u].append({'question':q['occurrences'][0]['id'],'origin':o['origin'],'option':o['letter']})
    table={}
    with a.relations.open(encoding='utf-8',newline='') as f:
        for x in csv.reader(f,delimiter='|'):
            if not x or x[0].startswith('#'):continue
            assert len(x)==9,x
            k=(int(x[0]),x[1]);assert k not in table,k;table[k]=x
    rows=[]; additions=[]; stats={}; unit_evidence=collections.defaultdict(list); seen=set()
    for year in original['years']:
        y=year['year'];counts=collections.Counter()
        for q in year['questions']:
            occ=[raw[i] for i in q['occurrences']]
            assert all(i not in seen for i in q['occurrences']);seen.update(q['occurrences'])
            assert [v['uid'] for v in occ]==q['uids'] and all(fingerprint(v)==q['hash'] and v['answer']==q['answer'] and v['reserve']==q['reserve'] and v['section']==q['section'] for v in occ)
            assert q['match'] in ('exact-text','single-model')
            counts['positions']+=1
            if q['answer'] is None:
                assert q['answer_mark']=='annulled' and not any(o['units'] for o in q['options'])
                counts['annulled']+=1
            elif q['directCandidate']:
                counts['literalPreviouslyMapped']+=1
            else:
                x=table.pop((y,shortkey(occ[0])));assert x[2]==q['answer'] and len(x[2])==1
                direct_ids=[]
                for l,v in zip(core.LETTERS,x[3:7]):
                    o=next(z for z in q['options'] if z['letter']==l)
                    assert not o['units']
                    direct=l==q['answer']
                    if v.startswith('-'):
                        assert not direct and len(v)>1
                        o.update({'analysisStatus':'reviewed-no-independent-target','analysisReason':v[1:]})
                        counts['alternativesNoTarget']+=1
                        continue
                    ids=['kb-'+s for s in v.split(';')]
                    assert len(ids)==len(set(ids)) and all(re.fullmatch(r'kb-[a-z0-9-]+',u) for u in ids)
                    o.update({'units':ids,'analysisStatus':'candidate-semantic-link','candidateKinds':{u:('existing-unit' if u in known else 'new-unit') for u in ids}})
                    if direct:direct_ids=ids
                    else:counts['alternativesLinked']+=1
                    for u in ids:
                        ev={'question':q['occurrences'][0],'uid':q['uids'][0],'year':y,'reserve':q['reserve'],'option':l,'origin':o['origin'],'note':x[7],'review':x[8] or None}
                        unit_evidence[u].append(ev)
                assert direct_ids
                q.update({'directCandidate':True,'semanticReview':{'status':'candidate-not-certified','note':x[7],'reviewFlag':x[8] or None,'evidence':'official PI question and definitive answer; prior references where available','position':x[1]}})
                counts['semanticMapped']+=1
                counts['semanticDirectExistingOnly' if all(u in known for u in direct_ids) else 'semanticDirectNewOrMixed']+=1
                if x[8]:counts['reviewFlags']+=1
                additions.append({'year':y,'position':x[1],'occurrences':q['occurrences'],'answer':q['answer'],'reserve':q['reserve'],'options':q['options'],'semanticReview':q['semanticReview']})
            rows.append({'year':y,**q})
        stats[str(y)]=dict(counts)
    assert not table and seen==set(raw) and len(additions)==118 and len(rows)==255
    assert sum(q['directCandidate'] for q in rows)==254
    # Same-topic contrasts are explicit: not a second destination, still a separate ALT origin.
    units=core.frequency(rows,{},canonical); uindex={u['unit']:u for u in units}
    annual={}
    for y in (2026,2024,2023):
        annual[str(y)]={u['unit']:u for u in core.frequency([q for q in rows if q['year']==y],{},canonical)}
    for u in units:
        uid=u['unit'];old=known.get(uid,{})
        u['candidateKind']='existing-unit' if uid in known else 'new-unit'
        u['destinationStatus']='candidate' if uid not in known else u['destinationStatus']
        u['semanticEvidence']=unit_evidence[uid]
        u['priorReferences']=previous_evidence[uid]
        u['byYear']={y:sums(index.get(uid,{})) for y,index in annual.items()}
        u['librePrior']=sums(old)
        u['combinedByTurn']={k:old.get(k,0)+u[k] for k in FIELDS}
        u['combinedByYear']={y:{k:old.get('byYear',{}).get(y,{}).get(k,0)+u['byYear'][y][k] for k in FIELDS} for y in annual}
        if uid not in known:
            u['sourceStatus']='exam-derived-candidate; independent source and canonical destination pending'
    assert all(u['destinationStatus']=='candidate' for u in units)
    pi_routes=route(rows,'Preguntas promoción interna')
    for y in (2026,2024,2023): pi_routes+=route([q for q in rows if q['year']==y],f'Preguntas {y} promoción interna')
    combined=[]
    for item in ((None,hist),*((y,core.load(a.kb/f'consolidated-{y}.json')) for y in (2026,2024,2023))):
        y,doc=item; pi=pi_routes[:2] if y is None else route([q for q in rows if q['year']==y],f'Preguntas {y} promoción interna')
        for lr,pr in zip(doc['routes'],pi):
            combined.append({'name':lr['name'],'candidateUnion':sorted(set(lr['candidates'])|set(pr['candidates'])),'verifiedUnchanged':lr['verified']})
    # Combined global frequencies also retain every Libre-only unit.
    global_frequency={uid:{k:known.get(uid,{}).get(k,0)+uindex.get(uid,{}).get(k,0) for k in FIELDS} for uid in sorted(set(known)|set(uindex))}
    summary={'byYear':stats,'positions':len(rows),'puntuable':254,'directMapped':254,'annulled':1,
             'semanticDirectExistingOnly':sum(s['semanticDirectExistingOnly'] for s in stats.values()),
             'semanticDirectNewOrMixed':sum(s['semanticDirectNewOrMixed'] for s in stats.values()),
             'semanticAlternativesReviewed':sum(s['alternativesNoTarget']+s['alternativesLinked'] for s in stats.values()),
             'semanticAlternativesLinked':sum(s['alternativesLinked'] for s in stats.values()),
             'semanticAlternativesNoTarget':sum(s['alternativesNoTarget'] for s in stats.values()),
             'reviewFlaggedQuestions':sum(s['reviewFlags'] for s in stats.values()),
             'existingReferencedUnits':sum(u['candidateKind']=='existing-unit' for u in units),
             'newReferencedUnits':sum(u['candidateKind']=='new-unit' for u in units),
             'newDirectUnits':sum(u['candidateKind']=='new-unit' and u['direct']>0 for u in units),
             'newAlternativeOnlyUnits':sum(u['candidateKind']=='new-unit' and not u['direct'] for u in units),
             'piFrequency':{k:sum(u[k] for u in units) for k in FIELDS},
             'combinedFrequency':{k:sum(u[k] for u in global_frequency.values()) for k in FIELDS},
             'routeCounts':{r['name']:len(r['candidates']) for r in pi_routes},
             'combinedRouteCounts':{r['name']:len(r['candidateUnion']) for r in combined},
             'remainingHistoricalAlternativeQuestions':sum(q['directCandidate'] and q['answer'] is not None and 'semanticReview' not in q and any(o['origin']=='alternative' and not o['units'] for o in q['options']) for q in rows)}
    report={'status':'all-scored-direct-mapped-as-candidates; no canonical certification','inputs':{'bankSha256':digest(a.bank),'auditSha256':digest(a.audit),'relationsSha256':digest(a.relations)},'summary':summary,
            'policy':'Preserve original answers and identities. Alternative link is a referenced concept, never endorsement of wrong statement; omitted alternative has explicit reason. Frequency once per question, turn, unit and origin, reserves separate. Annulled excluded. Existing untouched literal links remain partial.',
            'semanticAdditions':additions,'units':units,'routes':pi_routes,'combinedCandidates':combined,'combinedGlobalFrequency':global_frequency}
    core.write(a.output,report);print(json.dumps(summary,ensure_ascii=False,indent=2))
if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    for x in ('bank','audit','relations','kb','output'):p.add_argument('--'+x,type=Path,required=True)
    main(p.parse_args())
