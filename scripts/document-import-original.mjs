// Restore exact original bytes from a committed DOC-IMPORT receipt. Refuse overwrite.
import {readFile,writeFile} from 'node:fs/promises';
import {recoverImportOriginal} from '../src/lib/navigation/document-import-format.mjs';
const [receipt,output]=process.argv.slice(2);
if(!receipt||!output)throw Error('Uso: node scripts/document-import-original.mjs <recibo.json> <archivo-destino>');
const record=JSON.parse(await readFile(receipt,'utf8'));
await writeFile(output,await recoverImportOriginal(record),{flag:'wx'});
console.log('Original verificado y recuperado.');
