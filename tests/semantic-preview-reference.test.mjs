import test from 'node:test';
import assert from 'node:assert/strict';
import {JSDOM} from 'jsdom';
import {createMdxPreview} from '../src/lib/wiki-editor-mdx.mjs';
import {renderEditorMarkdown} from '../src/lib/wiki-editor.mjs';
test('SEM-STORAGE-01.3 preview excludes short reference from rendered rows and offsets',()=>{
 const source='---\ntitle: A\n---\n\n<TreeTable numbering="none">\n\n{/* ax-semantic:ref:constitucion-1978/articulo-069-estudio */}\n\n- El Senado.\n\n</TreeTable>';
 const dom=new JSDOM('<div id="root" data-source-path="src/content/docs/fuentes/a.mdx"><div id="target"></div></div>');
 try{
 const root=dom.window.document.querySelector('#root'),target=root.querySelector('#target');
 createMdxPreview(root,source,renderEditorMarkdown)(source,target);
 assert.ok(target.querySelector('astro-xmind-tree-table'));
 assert.ok(target.textContent.includes('El Senado.'));
 assert.ok(!target.textContent.includes('ax-semantic'));
 }finally{dom.window.close();}
});
