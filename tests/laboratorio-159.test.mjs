import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Article 159 lab renders one editable working copy independently of the wiki', () => {
  const page = read('src/pages/laboratorio-159.astro');
  const example = read('src/examples/tree-table/articulo-159-visual.mdx');
  assert.match(page, /import ArticlePreview from '\.\.\/examples\/tree-table\/articulo-159-visual\.mdx'/);
  assert.equal(page.match(/<ArticlePreview \/>/g)?.length, 1);
  assert.equal(example.match(/<TreeTable\s/g)?.length, 1);
  assert.match(example, /Artículo 159/);
  assert.doesNotMatch(page, /inspectProposal|semantic-lab|fetch\(/);
});
