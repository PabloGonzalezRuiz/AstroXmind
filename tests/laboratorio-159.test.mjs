import { blindRequest } from "../scripts/laboratorio-159-ciego.mjs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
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

test('visual candidate is reproduced from the source with the pilot cuts', () => {
  const script = new URL('../scripts/laboratorio-159.mjs', import.meta.url);
  const generated = execFileSync(process.execPath, [fileURLToPath(script)], { encoding: 'utf8' });
  assert.equal(generated, read('src/examples/tree-table/articulo-159-visual.mdx'));
  assert.equal(generated, read('src/examples/tree-table/articulo-159.mdx'));
});

test('blind request includes only the declared rules and legal section', () => {
  const article = '## Texto legal consolidado (BOE)\n\nLiteral de prueba.\n\n## Elaboración de estudio\nResultado reservado.';
  assert.equal(blindRequest('Regla de prueba.', article), 'Regla de prueba.\n\n## Texto objetivo\n\nLiteral de prueba.');
  assert.throws(() => blindRequest('Regla de prueba.', 'Resultado reservado.'), /Missing rules or source/);
});
