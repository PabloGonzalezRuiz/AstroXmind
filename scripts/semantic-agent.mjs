import {readFile,writeFile} from 'node:fs/promises';
import {reviewSources} from './semantic-review-sources.mjs';
import {generateSemantic,githubModelsRequest} from '../src/lib/semantic-agent.mjs';
const document=process.env.AX_DOCUMENT,model=process.env.AX_MODEL,provider=process.env.AX_PROVIDER;
let evidence;
try{
 if(provider!=='github-models'||!model||!document)throw new Error('configuration');
 const item=(await reviewSources(process.cwd())).find(x=>x.provenance.document===document);
 if(!item||!item.provenance.commit)throw new Error('unverified-source');
 evidence=await generateSemantic({rules:await readFile('prompts/legislacion-treetable/v1/prompt.md','utf8'),item,model,provider,request:githubModelsRequest(process.env.AX_MODELS_TOKEN)});
}catch{evidence={schema:1,status:'error',error:'configuration-or-source-unavailable'};}
await writeFile('semantic-agent-evidence.json',JSON.stringify(evidence,null,2));
if(evidence.status!=='review-pending')process.exitCode=1;
