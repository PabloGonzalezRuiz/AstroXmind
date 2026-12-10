import {readFile,writeFile} from 'node:fs/promises';
import {buildSemanticPrompt} from '../src/lib/semantic-prompt.mjs';
import {createHash} from 'node:crypto';
const hash=text=>createHash('sha256').update(text).digest('hex');
const [mode,sourcePath,title,document,output,responsePath,preparedPath]=process.argv.slice(2);
if(!['prepare','freeze'].includes(mode)||!sourcePath||!title||!document||!output||(mode==='freeze'&&(!responsePath||!preparedPath)))throw Error('Usage: node scripts/semantic-blind-manual.mjs prepare|freeze SOURCE TITLE DOCUMENT OUTPUT [RESPONSE PREPARED_PROMPT]');
const rules=await readFile(new URL('../docs/semantic-prompt.md',import.meta.url),'utf8');
const source=await readFile(sourcePath,'utf8');
const item={source,provenance:{document,title}};
const prompt=buildSemanticPrompt(rules,item);
if(mode==='prepare'){
 await writeFile(output,prompt,{flag:'wx'});
 console.log(JSON.stringify({rulesHash:hash(rules),sourceHash:hash(source),promptHash:hash(prompt)}));
}else{
 const prepared=await readFile(preparedPath,'utf8');
 if(prepared!==prompt)throw Error('Prepared prompt mismatch: source, rules or identity changed');
 const response=await readFile(responsePath,'utf8');
 const {generateSemantic}=await import('../src/lib/semantic-agent.mjs');
 const evidence=await generateSemantic({rules,item,model:'unverified',provider:'chatgpt-manual',request:async()=>({text:response})});
 await writeFile(output,JSON.stringify({...evidence,sourceHash:hash(source),isolation:'operator-declared-not-verified',recordedAt:new Date().toISOString()},null,2)+'\n',{flag:'wx'});
 if(evidence.status!=='review-pending')process.exitCode=1;
}
