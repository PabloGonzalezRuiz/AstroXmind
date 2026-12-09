// Convert only explicit break tokens in TreeTable list labels, never enable raw HTML.
export function treeBreakMarkdown(pmd) {
  return pmd.split('\n').map(line => {
    const indent = /^(\s*)- /.exec(line)?.[1];
    return indent === undefined ? line : line.replace(/(?<!\\)<br\s*\/?\s*>/gi, '  \n' + indent + '  ');
  }).join('\n');
}
