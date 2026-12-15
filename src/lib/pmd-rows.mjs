import {treeBreakMarkdown} from './tree-break-markdown.mjs';
import {renderEditorMarkdown} from './markdown-gfm.mjs';
import {buildTreeTableRows} from '../../examples/astro-component-lab/src/components/tree-table-model.ts';

export function pmdRows(markdown,props,inspection,render=renderEditorMarkdown){
 return buildTreeTableRows(render(treeBreakMarkdown(markdown)),props,inspection);
}

export function semanticLabRows(pmd){
 const fenced=/^\s*```(?:markdown|md|pmd)?[ \t]*\r?\n([\s\S]*?)\r?\n```\s*$/i.exec(pmd);
 return pmdRows(fenced?.[1]??pmd,{numbering:'siblings',profile:'study',collapsible:'true',numberingLayout:'separate'});
}
