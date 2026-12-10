import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { githubModelsRequest } from '../src/lib/semantic-agent.mjs';

export const rulesPath = 'prompts/legislacion-treetable/piloto-159/prompt-ciego.md';
const articlePath = 'src/content/docs/fuentes/legislacion/000_constitucion-1978/1830-articulo-159.mdx';
const referencePath = 'src/examples/tree-table/articulo-159.mdx';
const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const sha256 = value => createHash('sha256').update(value).digest('hex');

export function blindRequest(rules, article) {
  const match = article.match(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/m);
  if (!rules.trim() || !match?.[1].trim()) throw Error('Missing rules or source');
  return rules.trim() + '\n\n## Texto objetivo\n\n' + match[1].trim();
}

async function generate() {
  const prompt = blindRequest(read(rulesPath), read(articlePath));
  const model = 'openai/gpt-4.1-mini';
  const evidence = { model, rulesPath, requestHash: sha256(prompt), prompt, status: 'request-error' };
  try {
    const response = await githubModelsRequest(process.env.AX_MODELS_TOKEN)({ prompt, model });
    evidence.actualModel = response.model;
    evidence.response = response.text;
    const fenced = /^\s*```(?:markdown|md|pmd)?\s*\n([\s\S]+?)\n```\s*$/i.exec(response.text ?? '');
    evidence.status = fenced ? 'generated' : 'invalid-response';
    evidence.pmd = fenced?.[1];
  } catch (error) {
    evidence.error = error.message;
    evidence.httpStatus = error.httpStatus;
  }
  writeFileSync('laboratorio-159-ejecucion.json', JSON.stringify(evidence, null, 2));
  if (evidence.status !== 'generated') process.exitCode = 1;
}

function compare() {
  const evidence = JSON.parse(readFileSync('laboratorio-159-ejecucion.json', 'utf8'));
  if (evidence.status !== 'generated') throw Error('No generated proposal');
  const expected = read(referencePath).match(/<TreeTable[^>]*>\s*([\s\S]*?)\s*<\/TreeTable>/)[1];
  const normalized = value => value.replace(/\r\n/g, '\n').trim().split('\n').map(line => line.trimEnd());
  const actual = normalized(evidence.pmd);
  const reference = normalized(expected);
  const firstDifference = Array.from({ length: Math.max(actual.length, reference.length) }, (_, index) => index)
    .find(index => actual[index] !== reference[index]);
  const comparison = { exact: firstDifference === undefined, actualRows: actual.length, referenceRows: reference.length };
  if (firstDifference !== undefined) {
    comparison.firstDifference = {
      line: firstDifference + 1,
      generated: actual[firstDifference] ?? null,
      reference: reference[firstDifference] ?? null,
    };
  }
  writeFileSync('laboratorio-159-comparacion.json', JSON.stringify(comparison, null, 2));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv[2] === 'compare') compare();
  else await generate();
}
