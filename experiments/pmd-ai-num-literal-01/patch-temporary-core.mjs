// Experiment only: apply a narrowly scoped source patch to a temporary pinned checkout.
// Do not filter diagnostics after projection. Exercise actual modified core.
import {readFileSync,writeFileSync} from 'node:fs';
import {join} from 'node:path';
import assert from 'node:assert/strict';
export function patchTemporaryCore(dir){
 const path=join(dir,'src/adapters/xmind/native-enumeration.ts');
 const before=readFileSync(path,'utf8');
 const anchor="const numberExtension = (topic: NativeJsonObject) =>";
 const guard="if (!prefix.test(t.title)) diagnostics.push({ id: t.id, code: 'ENUM_AMBIGUOUS_PREFIX' });";
 const conflict="if (prefix.test(t.title))";
 const applyConflict="!t.original && t.numbering && prefix.test(t.title)";
 const escapeGuard=".replace(/^(\\d+)([.)])(?=\\s)/, '$1\\\\$2'),";
 for(const s of [anchor,guard,conflict,applyConflict,escapeGuard])assert.equal(before.split(s).length,2,'patch anchor changed: '+s);
 const predicate="const isolatedOriginal = (title: string) => /^(?:\\d+(?:\\.\\d+)*[.)]|[IVXLCDMivxlcdm]+[.)])$/u.test(title);\n";
 const after=before.replace(anchor,predicate+anchor)
  .replace(guard,"if (!prefix.test(t.title) && !(isolatedOriginal(t.title) && !t.numbering && nodes.some((child) => child.parentIndex !== null && sheet.topics[child.parentIndex]?.id === t.id))) diagnostics.push({ id: t.id, code: 'ENUM_AMBIGUOUS_PREFIX' });")
  .replace(conflict,"if (prefix.test(t.title) || isolatedOriginal(t.title))")
  .replace(applyConflict,"!t.original && t.numbering && (prefix.test(t.title) || isolatedOriginal(t.title))")
  .replace(escapeGuard,".replace(/^(\\d+)([.)])(?=\\s|$)/, '$1\\\\$2'),");
 assert.notEqual(after,before);
 writeFileSync(path,after);
}
