"""Run from repository root with a directory of original ZIPs. No extraction."""
import difflib, hashlib, json, re, sys, zipfile
from pathlib import Path

def fingerprint(data):
    return [len(data), hashlib.sha256(data).hexdigest()]

def delta(before, after):
    return list(difflib.unified_diff(before.decode().splitlines(True),
                                    after.decode().splitlines(True), n=0))

out = Path(__file__).parent
packs, groups, originals = {}, {}, {}
for path in sorted(Path(sys.argv[1]).glob('pmd-ai-*.zip')):
    with zipfile.ZipFile(path) as z:
        prefix = 'ai/semantic/v1/'
        manifest, = [p for p in (prefix+'bundle/manifest.json', prefix+'bundle-manifest.json')
                     if p in z.namelist()]
        meta = json.loads(z.read(manifest))
        entries = meta['documents']
        assert len(entries) == len({e['path'] for e in entries}) == 6
        raw = [z.read(e['path']) for e in entries]
        docs = [[e['path'], *fingerprint(b)] for e,b in zip(entries,raw)]
        group = fingerprint(json.dumps(docs).encode())[1][:16]
        groups[group] = docs
        errors = [e['path'] for e,b in zip(entries,raw) if fingerprint(b)[1] != e['sha256']]
        packs[path.name] = dict(zipBytesSha256=fingerprint(path.read_bytes()), version=meta['version'],
                                manifest=manifest, group=group, mismatches=errors)
        originals[group] = raw

rules = Path('docs/semantic-prompt-05.md').read_bytes()
old = Path('docs/semantic-prompt.md').read_bytes()
parts = re.split(rb'(?m)^# DOCUMENTO (\d): ([^\n]+)\n\n', rules)
assert parts[1::3] == [str(i).encode() for i in range(1,7)]
sections = [b.removesuffix(b'\n') if i<5 else b for i,b in enumerate(parts[3::3])]
data = dict(packages=packs, groups=groups, prompt03=fingerprint(old), prompt05=fingerprint(rules),
            sections=[[n.decode(),*fingerprint(b)] for n,b in zip(parts[2::3],sections)])
for group,raw in originals.items():
    print(group,[len(b) for b in raw], [i+1 for i,(a,b) in enumerate(zip(raw,sections)) if a==b],
          [i+1 for i,(a,b) in enumerate(zip(raw,sections)) if a.strip()==b.strip()])
    if len(sys.argv)>2:
        for i,(a,b) in enumerate(zip(raw,sections),1):
            Path(sys.argv[2],f'{group}-{i}.diff').write_text(''.join(delta(a,b)))
if len(sys.argv)>2:
    Path(sys.argv[2],'03-05.diff').write_text(''.join(delta(old,sections[3])))
(out/'inventory.json').write_text(json.dumps(data,indent=2,ensure_ascii=False)+'\n')
print([k for k,v in packs.items() if v['mismatches']])
