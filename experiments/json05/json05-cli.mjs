import {readFile} from 'node:fs/promises';
import {json05ToPmd} from './json05-to-pmd.mjs';
const [jsonPath, sourcePath] = process.argv.slice(2);
if (!jsonPath || process.argv.length > 4) throw Error('Usage: node json05-cli.mjs INPUT.json [ORIGINAL.txt]');
const result = json05ToPmd(await readFile(jsonPath,'utf8'), sourcePath ? await readFile(sourcePath,'utf8') : undefined);
if (!result.sourceVerified) console.error('Warning: fidelity to an independent original has not been verified.');
process.stdout.write(result.pmd);
