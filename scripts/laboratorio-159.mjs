import { readFileSync, writeFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const article = read('src/content/docs/fuentes/legislacion/000_constitucion-1978/1830-articulo-159.mdx');
const section = article.split('## Texto legal consolidado (BOE)')[1].split('## Elaboración de estudio')[0].trim();
const [title, ...paragraphs] = section.split(/\n\s*\n/);
const [appointment, qualifications, term, incompatibilities, common, independence] = paragraphs;
const [composition, appointmentList] = appointment.split(' de ellos, ');
const [compositionParent, byKing] = composition.split(/ (?=\d+ miembros)/);
const [qualificationParent, professions] = qualifications.split(' entre ');
const [firstProfessions, qualificationCommon] = professions.split(' todos ellos ');
const [incompatibilityParent, incompatibilityList] = incompatibilities.split(': ');
const numbered = (items, indent) => items.map(item => ' '.repeat(indent) + '- ' + item + ' [numbering=arabic]');
const splitSemicolons = text => text.replace(/; /g, ';\n').replace(/, y /g, ',\ny ').split('\n');
const original = (text, mode) => '  - ' + text.replace(/^(\d+)\./, '$1\\.') + ' [numberingOrigin=original' + (mode ? '; foldMode=' + mode : '') + ']';

const output = [
  'import TreeTable from "../../../examples/astro-component-lab/src/components/TreeTable.astro";',
  '',
  '<TreeTable profile="study" numbering="siblings" collapsible="true">',
  '',
  '- ' + title + ' [role=heading; readable=false; foldMode=branch]',
  original(compositionParent, 'branch'),
  '    - ' + byKing,
  '    - de ellos, [foldMode=numbered]',
  ...numbered(splitSemicolons(appointmentList), 6),
  original(qualificationParent + ' entre', 'numbered'),
  ...numbered(firstProfessions.replace(/, /g, ',\n').replace(' y Abogados', '\ny Abogados').split('\n'), 4),
  '    - todos ellos ' + qualificationCommon,
  original(term),
  original(incompatibilityParent + ':', 'numbered'),
  ...numbered(splitSemicolons(incompatibilityList), 4),
  '    - ' + common,
  original(independence),
  '',
  '</TreeTable>',
  '',
].join('\n');

if (process.argv.includes('--write')) {
  writeFileSync(new URL('../src/examples/tree-table/articulo-159-visual.mdx', import.meta.url), output);
} else {
  process.stdout.write(output);
}
