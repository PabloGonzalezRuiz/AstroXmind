import {semanticLabRows} from '../../src/lib/semantic-lab.mjs';
import {treeReadingSegments} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';

// Diagnostic only. Do not equate reading fidelity with V01–V07 acceptance.
export function compare05(pmd,title,source){
  if(typeof title!=='string'||!title.trim()||typeof source!=='string'||!source.trim())
    throw Error('Missing input');
  const rows=semanticLabRows(pmd);
  const cells=rows.flat();
  const roots=cells.filter(c=>c.parent==='');
  const segments=treeReadingSegments(rows);
  const heading=segments.find(s=>s.key===roots[0]?.key);
  const prefix=title+' — ';
  const theme=heading?.text.slice(prefix.length)??'';
  const header=roots.length===1 && roots[0].role==='heading' &&
    cells.filter(c=>c.role==='heading').length===1 &&
    heading?.text.startsWith(prefix)===true && /\p{Lu}/u.test(theme) &&
    theme===theme.toUpperCase() && !cells.some(c=>c.role==='descriptor' &&
      c.labelHtml.replace(/<[^>]+>/g,'').trim().toUpperCase()===theme);
  if(!header)return {header:false,exact:false,normalized:false};
  const literal=segments.filter(s=>s.key!==heading.key).map(s=>s.text).join(' ');
  const normalize=s=>s.replace(/\s+/gu,' ').trim();
  return {header,exact:literal===source,normalized:normalize(literal)===normalize(source)};
}
