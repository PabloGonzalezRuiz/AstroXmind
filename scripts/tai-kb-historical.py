#!/usr/bin/env python3
"""Adapt historical direct-only manifests to the common TAI-KB audit schema.
Offline: no source certification, no semantic inference, no input changes.
"""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import runpy

# Reuse the same bank index, DEV-03 UID, frequency and JSON writer as 2026.
common = runpy.run_path(str(Path(__file__).with_name('tai-kb-consolidate.py')))
load, write, bank_index, frequency = (common[k] for k in ('load', 'write', 'bank_index', 'frequency'))
LETTERS = common['LETTERS']


def rows(doc):
    return doc['relations'] if 'relations' in doc else doc['rows']


def difference(a, b):
    """Report differences, never normalize away source text or invent pairings."""
    return [k for k in ('stem', *LETTERS)
            if (a['stem'] != b['stem'] if k == 'stem' else a['options'][k] != b['options'][k])]


def pair_key(row):
    return (row.get('A', row.get('id')), row.get('B'))


def make_routes(units, name, alt_complete=False):
    result = []
    for expanded, label in ((False, name), (True, name + ' expandido')):
        applicable = [u for u in units if u['direct'] or (expanded and u['alternative'])]
        ordinary = lambda u: u['directOrdinary'] or (expanded and u['alternativeOrdinary'])
        result.append({'name': label,
                       'status': 'candidate' if not expanded or alt_complete else 'partial-alternatives-not-mapped',
                       'verified': [u['unit'] for u in applicable if u['destinationStatus'] == 'verified'],
                       'candidates': [u['unit'] for u in applicable if u['destinationStatus'] == 'candidate'],
                       'ordinary': [u['unit'] for u in applicable if ordinary(u)],
                       'reserveOnly': [u['unit'] for u in applicable if not ordinary(u)]})
    return result


def option_rows(a, unit):
    for letter in LETTERS:
        if a['answer_status'] == 'annulled':
            yield {'letter': letter, 'literalA': a['options'][letter], 'origin': 'annulled',
                   'mark': None, 'units': [], 'semanticStatus': 'annulled-not-counted'}
        elif letter == a['answer']:
            yield {'letter': letter, 'literalA': a['options'][letter], 'origin': 'direct',
                   'mark': 'DIRECT', 'units': [unit], 'semanticStatus': 'existing-candidate'}
        else:
            yield {'letter': letter, 'literalA': a['options'][letter], 'origin': 'alternative',
                   'mark': 'ALT-' + letter.upper(), 'units': [], 'semanticStatus': 'not-analyzed'}


def audit_year(raw_bank, year, paths, canonical):
    docs = [load(p) for p in paths]
    latest = rows(docs[-1])
    final_pairs = {pair_key(r): r for r in latest}
    assert len(final_pairs) == len(latest), 'duplicate final pair'
    exam_ids = {e['exam_id'] for e in raw_bank['exams'] if e['exam_id'].startswith(f'Libre-{year}-')}
    assert exam_ids, f'missing year {year}'
    bank = bank_index(raw_bank, exam_ids)
    assert sorted(k for pair in final_pairs for k in pair if k) == sorted(bank), 'final coverage mismatch'
    previous, batches = set(), []
    for path, doc in zip(paths, docs):
        current = rows(doc)
        stats, seen, errors = Counter(), set(), []
        normalized, metadata = [], {}
        for r in current:
            key = pair_key(r)
            a_id, b_id = key
            if key not in final_pairs:
                errors.append([a_id, 'pair differs from final snapshot'])
                continue
            if a_id not in bank or (b_id and b_id not in bank):
                errors.append([a_id, 'unknown occurrence'])
                continue
            a, b = bank[a_id], bank[b_id] if b_id else None
            if r.get('reserve') != a['reserve']:
                errors.append([a_id, 'reserve mismatch'])
            if 'answer' not in r:
                stats['answersAbsentInSnapshot'] += 1
            elif r['answer'] != a['answer']:
                errors.append([a_id, 'answer mismatch'])
            if 'answerStatus' in r:
                expected = {'definitive-in-bank': 'definitive'}.get(r['answerStatus'], r['answerStatus'])
                if expected != a['answer_status']:
                    errors.append([a_id, 'answer status mismatch'])
            if 'uid' in r:
                if r['uid'] != a['uid']:
                    errors.append([a_id, 'UID mismatch'])
                else:
                    stats['storedUidMatched'] += 1
            occurrences = []
            for model, x in [('A' if b else 'single', a), ('B', b)]:
                if x is None:
                    continue
                if x['id'] in seen:
                    errors.append([x['id'], 'duplicate occurrence'])
                seen.add(x['id'])
                stats['bankUidsResolved'] += 1
                occurrences.append({'id': x['id'], 'uid': x['uid'], 'model': model,
                                    'historicalCode': None, 'duplicate_group': x['duplicate_group'],
                                    'stem': x['stem'], 'rawOptions': x['options'], 'answer': x['answer'],
                                    'answerStatus': x['answer_status'], 'reviewRequired': x.get('review_required')})
            delta = difference(a, b) if b else []
            if b is None:
                match = 'single-model'
            elif (a['section'], a['reserve'], a['answer'], a['answer_status']) != (b['section'], b['reserve'], b['answer'], b['answer_status']):
                match = 'unresolved'
                errors.append([a_id, 'A/B section, reserve or answer mismatch'])
            elif not delta and a['duplicate_group'] == b['duplicate_group']:
                match = 'exact'
            elif delta and a['duplicate_group'] != b['duplicate_group'] and final_pairs[key].get('match') == 'contextual-verified':
                # Explicit historical association only; differences remain visible and PDF validation is pending.
                match = 'contextual-candidate'
            else:
                match = 'unresolved'
                errors.append([a_id, 'unresolved A/B equivalence'])
            stats[match] += 1
            unit = r.get('unit')
            if a['answer_status'] == 'annulled':
                stats['annulled'] += 1
                if unit is not None:
                    errors.append([a_id, 'annulled question has direct unit'])
            elif a['answer'] is not None and a['answer'] in LETTERS and unit:
                stats['reserve' if a['reserve'] else 'ordinaryCounted'] += 1
                # Preserve canonical proposals from historical rows but never promote their status.
                candidate = r.get('canonical') or {}
                if unit not in canonical and (r.get('canonicalId') or candidate.get('id')):
                    canonical[unit] = {'canonicalId': r.get('canonicalId') or candidate['id'],
                                       'integrationStatus': 'blocked-until-validation'}
            else:
                errors.append([a_id, 'missing direct candidate or unsupported answer'])
            normalized.append({'group': a['duplicate_group'], 'match': match, 'differenceFields': delta,
                               'reserve': a['reserve'], 'section': a['section'], 'occurrences': occurrences,
                               'correct': a['answer'], 'answerStatus': a['answer_status'] + '-in-bank',
                               'reserveActivated': None, 'originalRelation': r,
                               'options': list(option_rows(a, unit))})
        units = frequency(normalized, metadata, canonical)
        actual = {u['unit']: (u['directOrdinary'], u['directReserve']) for u in units}
        old = doc.get('frequency2024', doc.get('frequencies', doc.get('frequency')))
        if year == 2024:
            old_counts = {u['unit']: (u.get('ordinary', u.get('candidate2024Ordinary', 0)),
                                      u.get('reserve', u.get('candidate2024Reserve', 0))) for u in old}
        else:
            old_counts = {u['unit']: (u.get('ordinary2023Provisional', 0), u.get('reserve2023Provisional', 0)) for u in old}
        old_counts = {k: v for k, v in old_counts.items() if any(v)}
        changes = [[k, old_counts.get(k), actual.get(k)] for k in sorted(actual.keys() | old_counts.keys())
                   if actual.get(k) != old_counts.get(k)]
        old_route = doc['route']['units']
        route_differences = {'missing': sorted(actual.keys() - set(old_route)),
                             'extra': sorted(set(old_route) - actual.keys()),
                             'duplicates': len(old_route) - len(set(old_route))}
        if not previous.issubset(seen):
            errors.append(['lost cumulative occurrences'])
        previous = seen
        assert not errors, (Path(path).name, errors)
        assert not changes and not any(route_differences.values()), (Path(path).name, changes, route_differences)
        assert len({q['group'] for q in normalized}) == len(normalized), 'duplicate normalized question group'
        batches.append({'file': Path(path).name, 'sha256': hashlib.sha256(Path(path).read_bytes()).hexdigest(),
                        'questions': len(current), 'occurrences': len(seen), **dict(stats),
                        'frequencyDifferences': changes, 'routeDifferences': route_differences, 'errors': errors})
    assert previous == set(bank), 'missing final occurrences'
    return {'status': 'structurally-audited-direct-only-not-certified', 'year': year,
            'batches': batches, 'questions': normalized, 'units': units,
            'routes': make_routes(units, f'Preguntas {year}'),
            'summary': {'questions': len(normalized), 'occurrences': len(previous), 'exact': stats['exact'],
                        'contextual': stats['contextual-candidate'], 'singleModel': stats['single-model'],
                        'annulled': stats['annulled'], 'ordinaryCounted': stats['ordinaryCounted'],
                        'reserve': stats['reserve'], 'storedUidMatched': stats['storedUidMatched'],
                        'derivedUids': len(previous)-stats['storedUidMatched'],
                        'answerStatuses': dict(Counter(o['answerStatus'] for q in normalized for o in q['occurrences'])),
                        'directDestinations': len(units), 'verifiedDestinations': sum(u['destinationStatus']=='verified' for u in units),
                        'alternativeRelations': 0, 'alternativesUnmapped': sum(o['origin']=='alternative' for q in normalized for o in q['options'])}}


def global_report(reports, canonical, legacy):
    units_by_year = {r['year']: {u['unit']: u for u in r['units']} for r in reports}
    all_questions = [q for r in reports for q in r['questions']]
    assert len({o['uid'] for q in all_questions for o in q['occurrences']}) == sum(len(q['occurrences']) for q in all_questions)
    units = frequency(all_questions, {}, canonical)
    for u in units:
        u['byYear'] = {str(y): {k: us.get(u['unit'], {}).get(k, 0) for k in
            ('directOrdinary', 'directReserve', 'alternativeOrdinary', 'alternativeReserve')} for y, us in units_by_year.items()}
        u['directYears'] = [y for y, us in units_by_year.items() if us.get(u['unit'], {}).get('direct')]
    routes = make_routes(units, 'Preguntas de examen')
    legacy_counts = {u['unit']:u for u in legacy['frequency']}
    actual_direct = {u['unit']:u for u in units if u['direct']}
    mismatches = []
    for key in sorted(legacy_counts.keys() | actual_direct.keys()):
        for year in units_by_year:
            for role in ('ordinary','reserve'):
                field = role+str(year)+('Provisional' if year == 2023 else '')
                before = legacy_counts.get(key, {}).get(field, 0)
                after = actual_direct.get(key, {}).get('byYear', {}).get(str(year), {}).get('direct'+role.title(), 0)
                if before != after:
                    mismatches.append([key,field,before,after])
    old_route = legacy['fundamental']['units']
    route_delta = {'missing': sorted(actual_direct.keys()-set(old_route)), 'extra': sorted(set(old_route)-actual_direct.keys()),
                   'duplicates': len(old_route)-len(set(old_route))}
    assert not mismatches and not any(route_delta.values()), (mismatches, route_delta)
    return {'status': 'candidate-direct-union-expanded-partial', 'years': [r['year'] for r in reports],
            'alternativeCoverage': {'2026': 'existing-candidate-map', '2024': 'not-mapped', '2023': 'not-mapped'},
            'units': units, 'routes': routes,
            'legacyGlobalAudit': {'source': '2023-audit-01.json', 'frequencyDifferences': mismatches, 'routeDifferences': route_delta},
            'summary': {'questions': len(all_questions), 'occurrences': sum(len(q['occurrences']) for q in all_questions),
                        'directOrdinary': sum(u['directOrdinary'] for u in units), 'directReserve': sum(u['directReserve'] for u in units),
                        'alternativeOrdinary': sum(u['alternativeOrdinary'] for u in units), 'alternativeReserve': sum(u['alternativeReserve'] for u in units),
                        'directDestinations': sum(bool(u['direct']) for u in units), 'expandedCandidates': len(units),
                        'sharedDirectAcrossYears': sum(len(u['directYears'])>1 for u in units),
                        'allThreeYearsDirect': sum(len(u['directYears'])==3 for u in units),
                        'verifiedDestinations': sum(u['destinationStatus']=='verified' for u in units)}}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--bank', required=True)
    parser.add_argument('--directory', required=True, help='historical manifests and consolidated-2026.json')
    parser.add_argument('--output-directory', required=True)
    args = parser.parse_args()
    directory, output = Path(args.directory), Path(args.output_directory)
    output.mkdir(parents=True, exist_ok=True)
    raw = Path(args.bank).read_bytes()
    bank = json.loads(raw)
    digest = hashlib.sha256(raw).hexdigest()
    prior = load(directory/'consolidated-2026.json')
    assert prior['bankSha256'] == digest, 'bank changed since 2026 audit'
    canonical = {u['unit']: u for u in load(directory/'canonical-03.json')['units']}
    reports = [prior]
    for year in (2024, 2023):
        paths = [directory/f'{year}-{n:02}.json' for n in range(1,8)] + [directory/f'{year}-audit-01.json']
        report = audit_year(bank, year, paths, canonical)
        report['bankSha256'] = digest
        write(output/f'consolidated-{year}.json', report)
        print(year, json.dumps(report['summary'], ensure_ascii=False))
        reports.append(report)
    global_result = global_report(reports, canonical, load(directory/'2023-audit-01.json'))
    global_result['bankSha256'] = digest
    write(output/'consolidated-historical.json', global_result)
    print('global', json.dumps(global_result['summary'], ensure_ascii=False))


if __name__ == '__main__':
    main()
