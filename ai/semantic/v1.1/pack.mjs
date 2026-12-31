import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {resolve} from 'node:path';
import {fileURLToPath,pathToFileURL} from 'node:url';
const root=fileURLToPath(new URL('../../../',import.meta.url));
const sha=s=>createHash('sha256').update(s).digest('hex');
const paths=['ai/semantic/v1/catalog.json','docs/semantic-prompt.md','ai/semantic/v1/examples.md','ai/semantic/v1/validation.md','ai/semantic/v1.1/segmentation.md','ai/semantic/v1.1/examples.md'];
export const instruction='Lee íntegramente la documentación adjunta y aplica sus reglas al archivo fuente adjunto. Devuelve exclusivamente la elaboración en PMD conforme al protocolo establecido.';
export async function buildPackage(source){
 const match=source.match(/^(Artículo [0-9]+)\r?\n(?:\r?\n)?([\s\S]+)$/u);
 if(!match||!match[2].trim())throw Error('Source requires exact article heading and nonempty literal');
 const docs=await Promise.all(paths.map(async path=>({path,text:await readFile(resolve(root,path),'utf8')})));
 const knowledge='Reglamento PMD compacto legislativo v1.1-candidate. Lee todos los documentos. Las reglas complementarias R-COORD-01, R-PUNT-01, R-ALCANCE-01 y R-VERT-01 precisan el reglamento base. La primera línea del archivo fuente es la cabecera exacta; el resto es literal legal. No uses fuentes externas ni soluciones históricas. Los ejemplos son únicamente sintéticos.\n'+docs.map((d,i)=>'\n# DOCUMENTO '+(i+1)+'\n\n'+d.text).join('\n');
 const files={'knowledge.md':knowledge,'source.txt':source,'instruction.txt':instruction,'messages.json':JSON.stringify([{role:'developer',content:knowledge},{role:'user',content:instruction+'\n\n'+source}],null,2)+'\n'};
 files['hashes.json']=JSON.stringify({version:'1.1-candidate',documents:docs.map(d=>({path:d.path,sha256:sha(d.text)})),files:Object.fromEntries(Object.entries(files).map(([k,v])=>[k,sha(v)]))},null,2)+'\n';
 return files;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href){
 const [sourcePath,out]=process.argv.slice(2);if(!sourcePath||!out)throw Error('Usage: node pack.mjs SOURCE OUTPUT_DIRECTORY');
 const files=await buildPackage(await readFile(sourcePath,'utf8'));await mkdir(out,{recursive:true});
 for(const [name,value] of Object.entries(files))await writeFile(resolve(out,name),value,{flag:'wx'});
 console.log(files['hashes.json']);
}
