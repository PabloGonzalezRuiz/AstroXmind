// Restore exact original bytes from a committed DOC-IMPORT receipt. Refuse overwrite.
import {readFile,writeFile} from 'node:fs/promises';
import {dirname,join} from 'node:path';
import {recoverImportOriginal,hydrateArchivedOriginal} from '../src/lib/navigation/document-import-format.mjs';
const [receipt,output]=process.argv.slice(2);
if(!receipt||!output)throw Error('Uso: node scripts/document-import-original.mjs <recibo.json> <archivo-destino>');
const record=JSON.parse(await readFile(receipt,'utf8'));
let ownerId=record.documentId;
if(record.original?.receipt){
 const ref=record.original;
 if(!/^[a-zA-Z0-9_-]+\.json$/.test(ref.receipt))throw Error('Referencia de original inválida.');
 const owner=JSON.parse(await readFile(join(dirname(receipt),ref.receipt),'utf8'));
 if(owner.documentId+'.json'!==ref.receipt||owner.original?.receipt||owner.original?.sha256!==ref.sha256||owner.original?.name!==ref.name||owner.original?.bytes!==ref.bytes)throw Error('Original compartido no coincide.');
 record.original=owner.original;ownerId=owner.documentId;
}
record.original=await hydrateArchivedOriginal(record.original,ownerId,name=>readFile(join(dirname(receipt),name),'utf8'));
await writeFile(output,await recoverImportOriginal(record),{flag:'wx'});
console.log('Original verificado y recuperado.');
