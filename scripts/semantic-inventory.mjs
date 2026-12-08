// Read-only inventory of published navigation entries and existing semantic records.
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {loadNavigationEntries} from './navigation-content.mjs';
import {buildNavigationIndex} from '../src/lib/navigation/index.mjs';
import {decodeRecord,hashText,assertSemanticRecords} from '../src/lib/semantic-core.mjs';
import {planSemanticBatch} from '../src/lib/semantic-batch-plan.mjs';
export async function readSemanticInventory(root){
 const entries=loadNavigationEntries(root),index=buildNavigationIndex(entries);
 const objects=[],issues=[];
 for(const entry of entries){
  const document=entry.navigation.id,node=index.nodes[document];
  if(!node)continue;
  const text=readFileSync(resolve(root,'src/content/docs',entry.source),'utf8');
  if(!text.includes('ax-semantic:'))continue;
  // Do not infer a source from old tables or from the record itself.
  const sourceSections=[...text.matchAll(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)];
  const currentSource=sourceSections.length===1?sourceSections[0][1].trim():null;
  let integrity=true;try{await assertSemanticRecords(text);}catch{integrity=false;}
  const markers=[...text.matchAll(/^\s*\{\/\* ax-semantic:([^\s]+) \*\/\}[ \t]*$/gm)];
  if(!markers.length)issues.push({document,reason:'invalid-marker'});
  for(const marker of markers){
   let r;try{r=decodeRecord(marker[1]);}catch{issues.push({document,reason:'invalid-record'});continue;}
   const sourceHash=currentSource===null?null:await hashText(currentSource);
   const oneTable=[...text.matchAll(/^<TreeTable(?:\s[^\n]*)?>\s*$/gm)].length===1;
   objects.push({id:r.id,document,branchIds:[...node.ancestors,document],review:r.review,revision:r.revision,sourceHash:r.sourceHash,currentSourceHash:sourceHash,bodyHash:r.bodyHash,agent:r.agent,agentVersion:r.agentVersion,representation:r.representation,inventoryConflict:!integrity?'invalid-record':!oneTable||markers.length!==1||currentSource===null?'ambiguous-source':null});
  }
 }
 return {schema:1,objects,issues};
}
export async function planPublishedSemanticBatch(root,options){
 const inventory=await readSemanticInventory(root);
 return {...planSemanticBatch(inventory.objects,options),inventoryIssues:inventory.issues};
}
