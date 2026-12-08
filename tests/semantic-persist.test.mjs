import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {semanticBody,assertSemanticRecords,reviseSemanticPmd} from '../src/lib/semantic-core.mjs';
import {renderLab} from '../src/lib/semantic-lab.mjs';
test('SEM-PERSIST-01 original Markdown independent and faithful Art69',async()=>{
const doc=readFileSync('src/content/docs/fuentes/legislacion/000_constitucion-1978/0820-articulo-069.mdx','utf8');
const original=doc.split('## Texto legal consolidado (BOE)\n\n')[1].split('\n\n## Notas de consolidación BOE')[0];
const part=doc.match(/<TreeTable[^>]*>\n([\s\S]*?)\n<\/TreeTable>/)[1];
const {record,body}=semanticBody(part);assert.equal(record.source,original);assert.equal(record.body,body);assert.ok(renderLab(body,original).faithful);await assertSemanticRecords(doc);assert.equal((await reviseSemanticPmd(record,body)).source,original);assert.ok(doc.includes('BOE-A-2026-10881'));
});
