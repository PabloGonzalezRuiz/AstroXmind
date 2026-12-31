#!/usr/bin/env python3
"""Offline GSI test comparison; no modifications to source banks or canonical links."""
import argparse, collections, importlib.util, math, re, unicodedata
from pathlib import Path
spec=importlib.util.spec_from_file_location('pi',Path(__file__).with_name('tai-kb-pi-import.py'))
pi=importlib.util.module_from_spec(spec);spec.loader.exec_module(pi)
core=pi.core
DATES={2023:('2023-09-16','2023-09-17'),2024:('2024-12-14','2024-12-14'),2026:('2026-05-23','2026-05-23')}
EXPECTED=[(False,n) for n in range(1,101)]+[(True,n) for n in range(1,6)]

def parse(pdf):
    rows=[]; q=None; reserve=False; field=None
    def flush():
        if q is None:return
        assert list(q['options'])==list(core.LETTERS),(pdf,q['number'],q['options'])
        q['stem']='\n'.join(q['stem']).strip()
        q['options']={k:'\n'.join(v).strip() for k,v in q['options'].items()}
        assert q['stem'] and all(q['options'].values()),(pdf,q['number'])
        rows.append(q)
    for page,raw in enumerate(pi.text(pdf).split('\f'),1):
        for line in raw.splitlines():
            s=line.strip()
            if not s or re.fullmatch(r'20\d\d\s+-\s+GSI-.*Página\s+\d+\s+de\s+\d+',s):continue
            if s.lower()=='preguntas de reserva':
                flush();q=None;reserve=True;continue
            m=re.match(r'^(\d+)\.\s+(.+)$',line)
            if m:
                flush();q={'section':'primer ejercicio','number':int(m[1]),'reserve':reserve,'page':page,'stem':[m[2]],'options':{}};field='stem';continue
            assert q is not None,(pdf,page,s)
            if re.match(r'^\s+[abcd]\)\s+',line):
                for chunk in re.split(r'\s{2,}(?=[bcd]\)\s+)',s):
                    m=re.match(r'^([abcd])\)\s+(.+)$',chunk);assert m,(pdf,s)
                    field=m[1];assert field not in q['options'],(pdf,q['number'],field)
                    q['options'][field]=[m[2]]
            else:
                (q['stem'] if field=='stem' else q['options'][field]).append(s)
    flush()
    assert [(q['reserve'],q['number']) for q in rows]==EXPECTED,(pdf,[(q['reserve'],q['number']) for q in rows])
    return rows

def answers(pdf):
    txt=pi.text(pdf); assert 'PLANTILLA' in txt.upper(),pdf
    result={}; reserve=False
    for line in txt.splitlines():
        if 'preguntas de reserva' in line.lower():reserve=True;continue
        for m in re.finditer(r'(\d+)\.\s+([abcd]|ANULADA)(?:\s*\(?MODIFICADA\)?)?(?=\s|$)',line):
            k=(reserve,int(m[1]));assert k not in result,(pdf,k)
            result[k]=None if m[2]=='ANULADA' else m[2]
    assert set(result)==set(EXPECTED),(pdf,len(result),set(EXPECTED)-set(result))
    return result

def norm(s):return ' '.join(unicodedata.normalize('NFC',s).split())
def key(q):return (norm(q['stem']),tuple(sorted(norm(v) for v in q['options'].values())))
def tokens(s):
    s=unicodedata.normalize('NFKD',s.lower())
    return re.findall(r'[a-z0-9]+',''.join(c for c in s if not unicodedata.combining(c)))
def features(q):
    # Stem and alternatives separately indexed; downweight ubiquitous legal/exam wording via IDF.
    return collections.Counter('s:'+t for t in tokens(q['stem']))+collections.Counter('o:'+t for v in q['options'].values() for t in tokens(v))
def units_for(kb,pi_audit,pi_reuse):
    out={}
    def add(row,ids):
        us=sorted({u for o in row['options'] if o['origin']=='direct' for u in o['units']})
        for i in ids:out[i]=us
    for y in DATES:
        for q in core.load(kb/f'consolidated-{y}.json')['questions']:
            add(q,[o['id'] for o in q['occurrences']])
    for y in core.load(pi_audit)['years']:
        if isinstance(y,dict):
            for q in y.get('questions',[]):add(q,q['occurrences'])
    for q in core.load(pi_reuse)['semanticAdditions']:add(q,q['occurrences'])
    return out

def run(a):
    src=core.load(a.downloads);gs=[];summary={}
    for s in src:
        p=a.pdfs/s['file'];assert pi.sha(p.read_bytes())==s['sha256'],p
    for s in src:
        if not s['id'].endswith('-test'):continue
        ex=s['id'][:-5];year=int(ex[:4]);qs=parse(a.pdfs/s['file'])
        final=answers(a.pdfs/(ex+'-definitiva.pdf'));prov=answers(a.pdfs/(ex+'-provisional.pdf'))
        for q in qs:
            k=(q['reserve'],q['number']);q.update(year=year,exam=ex,id=f'GSI-{ex}:{int(k[0])}:{k[1]}',uid=core.uid('GSI-'+ex,q),answer=final[k],provisional=prov[k])
        gs.extend(qs);summary[ex]={'questions':len(qs),'ordinary':sum(not q['reserve'] for q in qs),'reserve':sum(q['reserve'] for q in qs),'annulled':[q['id'] for q in qs if q['answer'] is None],'changed':[q['id'] for q in qs if q['answer']!=q['provisional']]}
    us=units_for(a.kb,a.pi_audit,a.pi_reuse)
    # Strictly first-part TAI for equivalence; practical context deliberately not collapsed.
    tai={}
    for bank in [a.bank,a.pi_bank]:
        for e in core.load(bank)['exams']:
            y=int(e['exam_id'].split('-')[1]);turn='L' if e['exam_id'].startswith('Libre') else 'PI'
            for q in e['questions']:
                if q['section']!='primera parte':continue
                k=(y,turn,q['reserve'],key(q));v=tai.setdefault(k,{**q,'year':y,'turn':turn,'ids':[],'uids':[],'units':[],'answers':[],'answerEvidence':[]})
                v['ids'].append(q['id']);v['uids'].append(core.uid(e['exam_id'],q));v['units']=sorted(set(v['units']+us.get(q['id'],[])))
                v['answerEvidence'].append({'id':q['id'],'letter':q['answer'],'status':q.get('answer_status','unknown')})
                if q['answer'] in list(core.LETTERS):
                    v['answers'].append(norm(q['options'][q['answer']]))
    tai=list(tai.values())
    fs=[features(q) for q in tai+gs];df=collections.Counter(k for f in fs for k in f);idf={k:math.log((1+len(fs))/(1+n))+1 for k,n in df.items()}
    def vec(f):
        x={k:v*idf[k] for k,v in f.items()};l=math.sqrt(sum(v*v for v in x.values()))
        return {k:v/l for k,v in x.items()} if l else {}
    vs=[vec(f) for f in fs];ti=collections.defaultdict(list)
    for i,x in enumerate(vs[:len(tai)]):
        for k,v in x.items():ti[k].append((i,v))
    def relation(g,t,score):
        when='same-day' if t['year']==g['year']!=2023 else 'gsi-before' if t['year']>g['year'] or t['year']==g['year']==2023 else 'tai-before'
        exact=key(g)==key(t);ga=norm(g['options'][g['answer']]) if g['answer'] else None
        return {'gsi':g['id'],'tai':t['ids'],'taiUids':t['uids'],'gsiYear':g['year'],'taiYear':t['year'],'chronology':when,'score':round(score,5),'exactWhitespaceOptionOrderIndependent':exact,'gsiAnswer':ga,'taiAnswers':sorted(set(t['answers'])),'taiAnswerEvidence':t['answerEvidence'],'answerTextAgreement':ga in t['answers'] if ga and t['answers'] else None,'existingTaiDirectCandidates':t['units']}
    exact=[];candidates=[]
    for g,x in zip(gs,vs[len(tai):]):
        scores=collections.defaultdict(float)
        for k,v in x.items():
            for i,w in ti[k]:scores[i]+=v*w
        for i,sc in sorted(scores.items(),key=lambda p:(-p[1],p[0]))[:a.top]:
            t=tai[i];r=relation(g,t,sc)
            if r['exactWhitespaceOptionOrderIndependent']:exact.append(r)
            elif sc>=a.threshold:candidates.append(r)
    # Independent exhaustive exact join (not limited by top-k or threshold).
    idx=collections.defaultdict(list)
    for t in tai:idx[key(t)].append(t)
    exact=[relation(g,t,1.0) for g in gs for t in idx[key(g)]]
    stems=collections.defaultdict(list)
    for t in tai:stems[norm(t['stem'])].append(t)
    stem_only=[relation(g,t,0) for g in gs for t in stems[norm(g['stem'])] if key(g)!=key(t)]
    gsi_groups=collections.defaultdict(list)
    for g in gs:gsi_groups[key(g)].append(g['id'])
    internal=[v for v in gsi_groups.values() if len(v)>1]
    a.out.mkdir(parents=True,exist_ok=True)
    core.write(a.out/'bank-gsi.json',{'status':'official-test-extraction-structural-only','sources':src,'questions':gs})
    core.write(a.out/'crossmatch.json',{'status':'literal-join-and-unreviewed-lexical-candidates','scope':'TAI first part only; 2019 reference included; GSI practical inventory only','inputHashes':{str(k):pi.sha(k.read_bytes()) for k in (a.bank,a.pi_bank,a.pi_audit,a.pi_reuse)},'examSummary':summary,'taiTextGroups':len(tai),'taiQuestionOccurrences':sum(len(t['ids']) for t in tai),'exact':exact,'sameStemDifferentOptions':stem_only,'gsiRepeatedFullText':internal,'lexicalCandidates':candidates,'threshold':a.threshold,'topPerGsi':a.top})
    core.write(a.out/'tai-groups.json',tai)
    print(summary,'TAI groups',len(tai),'exact',len(exact),'candidates',len(candidates))
if __name__=='__main__':
    p=argparse.ArgumentParser()
    for name in ('pdfs','downloads','bank','pi-bank','kb','pi-audit','pi-reuse','out'):p.add_argument('--'+name,type=Path,required=True)
    p.add_argument('--threshold',type=float,default=.35);p.add_argument('--top',type=int,default=5)
    run(p.parse_args())
