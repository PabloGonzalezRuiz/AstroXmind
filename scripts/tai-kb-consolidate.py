#!/usr/bin/env python3
"""Offline, read-only inputs. UID contract from DEV-03 importarBancoExamenes."""
import argparse, collections, hashlib, json
from pathlib import Path

LETTERS = 'abcd'
def load(path): return json.loads(Path(path).read_text(encoding='utf-8'))
def write(path, data):
    Path(path).write_text(json.dumps(data, ensure_ascii=False, indent=2)+'\n', encoding='utf-8')
def uid(exam, q):
    key = [exam, q['section'], q['reserve'], q['number']]
    return 'q-'+hashlib.sha256(json.dumps(key, ensure_ascii=False, separators=(',', ':')).encode()).hexdigest()

def bank_index(bank, exam_ids):
    result = {}
    for exam in bank['exams']:
        if exam['exam_id'] not in exam_ids: continue
        for q in exam['questions']:
            assert q['id'] not in result, 'duplicate bank ID'
            assert set(q['options']) == set(LETTERS), q['id']
            assert q['id'] in bank['duplicate_groups'][q['duplicate_group']], 'bank group index mismatch'
            result[q['id']] = {**q, 'uid': uid(exam['exam_id'], q)}
    assert len({q['uid'] for q in result.values()}) == len(result), 'duplicate bank UID'
    return result

def frequency(questions, metadata, canonical):
    by_unit = {}
    for q in questions:
        for origin in ('direct', 'alternative'):
            units = dict.fromkeys(u for o in q['options'] if o['origin']==origin for u in o['units'])
            for u in units:
                entry=by_unit.setdefault(u, {**metadata.get(u, {'unit':u}), 'direct':0, 'alternative':0,
                    'directOrdinary':0,'directReserve':0,'alternativeOrdinary':0,'alternativeReserve':0})
                entry[origin]+=1
                entry[origin+('Reserve' if q['reserve'] else 'Ordinary')]+=1
    for u, entry in by_unit.items():
        c=canonical.get(u, {})
        entry['destinationStatus']='verified' if c.get('integrationStatus')=='verified' and c.get('canonicalId') else 'candidate'
        entry['canonicalId']=c.get('canonicalId')
        entry['canonicalIntegrationStatus']=c.get('integrationStatus')
    return list(by_unit.values())

def audit(bank, rows, manifests, canonical, year):
    row_by_a={r['A']:r for r in rows}
    expected=[r[k] for r in rows for k in ('A','B') if r.get(k)]
    assert len(expected)==len(set(expected)) and set(expected)==set(bank), 'pair map does not cover bank exactly'
    assert len({r['A'] for r in rows})==len(rows)
    pair_by_id=row_by_a
    issues=[]; batches=[]; cumulative=[]; metadata={}; previous={}
    for path in manifests:
        doc=load(path)
        if 'base' in doc:
            assert doc['base']==previous.get('name'), 'invalid incremental base'
            current=cumulative+doc['questions']
        else: current=doc['questions']
        counts=collections.Counter()
        seen=set(); ids=set(); normalized=[]; errors=[]
        for original in current:
            occ=original['occurrences']; a_id=occ[0]['id']; r=pair_by_id.get(a_id)
            if not r: errors.append([a_id,'unknown pair']); continue
            expected_ids=[r[k] for k in ('A','B') if r.get(k)]
            if [o['id'] for o in occ]!=expected_ids: errors.append([a_id,'pair mismatch']); continue
            if a_id in seen: errors.append([a_id,'duplicate question'])
            seen.add(a_id)
            a=bank[a_id]; b=bank[r['B']] if r.get('B') else None
            if original.get('group')!=a['duplicate_group']: counts['legacyGroup']+=1
            if original.get('reserve',a['reserve'])!=a['reserve']: errors.append([a_id,'reserve mismatch'])
            if b and (a['reserve'],a['section'])!=(b['reserve'],b['section']): errors.append([a_id,'section or reserve mismatch'])
            if b and a['duplicate_group']==b['duplicate_group'] and a['stem']==b['stem'] and a['options']==b['options']:
                match='exact'
            elif b and r.get('match')=='context' and a['stem']==b['stem'] and all(a['options'][k]==b['options'][k] for k in 'abc') and a['options']['d']!=b['options']['d'] and (a['options']['d'].startswith(b['options']['d']+'\n') or b['options']['d'].startswith(a['options']['d']+'\n')):
                match='contextual-normalized'
            elif b: match='unresolved'; errors.append([a_id,'unresolved equivalence'])
            else: match='single-model'
            counts[match]+=1
            if original['correct']!=a['answer']: errors.append([a_id,'answer mismatch'])
            if b and b.get('answer') is not None and b['answer']!=a['answer']: errors.append([a_id,'model answer mismatch'])
            new_occ=[]
            for o in occ:
                k=o['id']; raw=bank[k]
                if k in ids: errors.append([k,'duplicate occurrence'])
                ids.add(k)
                if 'duplicate_group' in o and o['duplicate_group']!=raw['duplicate_group']: errors.append([k,'original group mismatch'])
                if o['uid']!=raw['uid']: errors.append([k,'UID mismatch'])
                else: counts['uidMatched']+=1
                if 'rawOptions' in o and o['rawOptions']!=raw['options']: errors.append([k,'raw options mismatch'])
                new_occ.append({**o,'duplicate_group':raw['duplicate_group'],'rawOptions':raw['options'],'answer':raw['answer'],'answerStatus':raw['answer_status']})
            if sorted(o['letter'] for o in original['options'])!=list(LETTERS): errors.append([a_id,'invalid letters'])
            options=[]
            for o in original['options']:
                l=o['letter']; direct=l==a['answer']; origin='direct' if direct else 'alternative'; mark='DIRECT' if direct else 'ALT-'+l.upper()
                if o['origin']!=origin: errors.append([a_id,l,'origin mismatch'])
                if o.get('mark') is None: counts['missingMark']+=1
                elif o['mark']!=mark: errors.append([a_id,l,'mark mismatch'])
                if 'label' not in o: counts['missingLabel']+=1
                elif o['label']!=a['options'][l]: counts['nonLiteralLabel']+=1
                else: counts['literalLabel']+=1
                if len(o['units'])!=len(set(o['units'])): errors.append([a_id,l,'duplicate option unit'])
                if direct and r['unit'] not in o['units']: errors.append([a_id,l,'direct unit mismatch'])
                options.append({**o,'mark':mark,'literalA':a['options'][l],'labelAudit':('missing' if 'label' not in o else 'literal' if o['label']==a['options'][l] else 'contextual-short-label' if match=='contextual-normalized' and l=='d' and a['options'][l].startswith(o['label']+'\n') else 'nonliteral'),'markAudit':('missing' if 'mark' not in o else 'matched')})
            normalized.append({**original,'group':a['duplicate_group'],'originalGroup':original['group'],'reserve':a['reserve'],'section':a['section'],'match':match,'occurrences':new_occ,'options':options})
        counts.update({'questions':len(current),'occurrences':len(ids),'ordinary':sum(not q['reserve'] for q in normalized),'reserve':sum(q['reserve'] for q in normalized)})
        if previous and not {x['occurrences'][0]['id'] for x in cumulative}.issubset(seen): errors.append(['lost cumulative questions'])
        for u in doc.get('units',[]): metadata[u['unit']]=u
        batches.append({'file':Path(path).name,**dict(counts),'errors':errors})
        issues.extend(errors); cumulative=current; previous={'name':Path(path).name}
    assert set(row_by_a)==seen, 'final manifest does not cover pair map'
    assert len({q['group'] for q in normalized})==len(normalized), 'duplicate normalized group'
    assert not issues, json.dumps(issues,ensure_ascii=False)
    units=frequency(normalized,metadata,canonical)
    assert sum(u['direct'] for u in units)>=len(normalized)
    routes=[]
    for name, mode in [(f'Preguntas {year}','direct'),(f'Preguntas {year} expandido','expanded')]:
        eligible=[u for u in units if u['direct'] or (mode=='expanded' and u['alternative'])]
        routes.append({'name':name,'verified':[u['unit'] for u in eligible if u['destinationStatus']=='verified'],
            'candidates':[u['unit'] for u in eligible if u['destinationStatus']=='candidate'],
            'ordinary':[u['unit'] for u in eligible if u['directOrdinary'] or (mode=='expanded' and u['alternativeOrdinary'])],
            'reserveOnly':[u['unit'] for u in eligible if not (u['directOrdinary'] or (mode=='expanded' and u['alternativeOrdinary']))]})
    return {'status':'structurally-audited-not-certified','year':year,'batches':batches,'questions':normalized,'units':units,'routes':routes,
        'summary':{'questions':len(normalized),'occurrences':len(ids),'ordinary':counts['ordinary'],'reserve':counts['reserve'],'exact':counts['exact'],'contextual':counts['contextual-normalized'],'singleModel':counts['single-model'],
        'reusedAcrossQuestions':sum(sum(1 for q in normalized if any(u['unit'] in o['units'] for o in q['options']))>1 for u in units),
        'bothOrigins':sum(bool(u['direct'] and u['alternative']) for u in units),'verifiedDestinations':sum(u['destinationStatus']=='verified' for u in units),
        'candidateDestinations':sum(u['destinationStatus']=='candidate' for u in units),
        'directOrdinaryRelations':sum(u['directOrdinary'] for u in units),'directReserveRelations':sum(u['directReserve'] for u in units),
        'alternativeOrdinaryRelations':sum(u['alternativeOrdinary'] for u in units),'alternativeReserveRelations':sum(u['alternativeReserve'] for u in units),
        'answerStatuses':dict(collections.Counter(o['answerStatus'] for q in normalized for o in q['occurrences']))}}

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('--bank',required=True);p.add_argument('--pairs',required=True);p.add_argument('--canonical')
    p.add_argument('--year',required=True,type=int);p.add_argument('--output',required=True);p.add_argument('manifests',nargs='+')
    a=p.parse_args(); rows=load(a.pairs)['rows']; exam_ids={r[k].split(':',1)[0] for r in rows for k in ('A','B') if r.get(k)}
    raw=Path(a.bank).read_bytes(); bank=bank_index(json.loads(raw),exam_ids)
    report=audit(bank,rows,a.manifests,{u['unit']:u for u in load(a.canonical)['units']} if a.canonical else {},a.year)
    report['bankSha256']=hashlib.sha256(raw).hexdigest()
    write(a.output,report); print(json.dumps(report['summary'],ensure_ascii=False))
if __name__=='__main__': main()
