import {semanticBody,encodeRecord,hashText,review,assertSemanticRecords} from './semantic-core.mjs';
import {inspectProposal} from './semantic-batch-review.mjs';
export const isMirrorPath=p=>/^src\/content\/docs\/fuentes\/legislacion\/000_constitucion-1978\/\d+-articulo-\d+\.mdx$/.test(p);
const importedStates=Object.freeze({
 '🟢':'🟢 **Elaboración importada · tabla árbol de origen.** Pendiente de revisión de completitud.',
 '🟡':'🟡 **Elaboración importada · árbol de origen.** Proyección preliminar a TreeTable, pendiente de revisión.'
});
const unifiedVersion='SEM-JSON-UNIFIED-02';
const states={draft:['🟡','Elaboración generada · pendiente de revisión humana.'],review:['🟡','Elaboración generada · pendiente de revisión humana.'],validated:['🟢','Elaboración validada.'],rejected:['🔴','Elaboración rechazada.']};
export function mirrorArticle(source,path,id,{allowLegacy=false}={}){
 if(!isMirrorPath(path))return null;
 const titles=[...source.matchAll(/^title: "([🟡🟢🔴]) (Artículo \d+)"$/gmu)];
 if(titles.length!==1)return null;
 const [,color,title]=titles[0];
 const n=title.split(' ').at(-1).padStart(3,'0');
 if(!path.endsWith('-articulo-'+n+'.mdx')||!id.endsWith('.Articulo'+n)||!source.includes('  id: '+id+'\n'))throw Error('SEM_IDENTITY');
 const legal=source.match(/^## Texto legal consolidado \(BOE\)\r?\n([\s\S]*?)(?=^## )/m)?.[1];
 const tables=[...source.matchAll(/^(<TreeTable[^>\n]*>)\r?\n([\s\S]*?)^<\/TreeTable>$/gm)];
 if(tables.length!==1||!legal)return null;
 const t=tables[0],item=semanticBody(t[2]);
 const legacy=allowLegacy&&!item.record&&Boolean(importedStates[color]&&source.split('\n').includes(importedStates[color]));
 if(!legacy&&item.record?.agent!=='LEG-MIRROR'&&!source.includes('🟡 **'+states.draft[1]+'**'))return null;
 const literal=legal.trim();
 const prefix=title+'\n\n';
 const withoutEditorialTitle=legacy||item.record?.provenance?.sourceFormat==='legacy-boe-section-no-title';
 if(!literal.startsWith(prefix)&&!withoutEditorialTitle)throw Error('SEM_SOURCE_UNVERIFIED');
 if(!literal.startsWith(prefix)&&/^Artículo \d+/u.test(literal))throw Error('SEM_SOURCE_UNVERIFIED');
 const text=literal.startsWith(prefix)?literal.slice(prefix.length):literal;
 const state=item.record?.review??'draft';
 if(!legacy&&(!states[state]||states[state][0]!==color||!source.includes(color+' **'+states[state][1]+'**')))throw Error('SEM_STATE');
 return {title,color,legal,text,table:t,item,state,id,path,legacy};
}
export async function transitionMirror(source,{path,id,state,body,expectedSource,date=new Date().toISOString()}){
 if(source!==expectedSource)throw Error('SEM_STALE');
 const a=mirrorArticle(source,path,id);
 if(!a||!states[state]||!['draft','validated','rejected'].includes(state))throw Error('SEM_INVALID');
 const old=a.item.record;
 if(old?.review==='validated')throw Error('SEM_PROTECTED');
 if(old&&(old.id!==id+':leg-mirror'||old.source!==a.text||old.sourceHash!==await hashText(a.text)||old.bodyHash!==await hashText(a.item.body)))throw Error('SEM_STALE');
 const nextBody=body??a.item.body;
 if(state!=='draft'&&nextBody!==a.item.body)throw Error('SEM_STALE');
 const checks=await inspectProposal(a.text,nextBody,{title:a.title,document:id,path});
 if(!['faithful','structure','numbering','header'].every(k=>checks[k]))throw Error('SEM_INVALID');
 const base=old??{schema:1,id:id+':leg-mirror',source:a.text,sourceHash:await hashText(a.text),body:a.item.body,bodyHash:await hashText(a.item.body),agent:'LEG-MIRROR',agentVersion:'LEG-MIRROR-03',execution:'imported-proposal',representation:'TreeTable',sourceKind:'legal',review:'draft',revision:1,history:[],approval:null,policy:'manual',provenance:{document:id,path,integrationCommit:'e39a414e2af79b4a574ae3b3a5a5d076013371c7'}};
 const r=await review(base,nextBody,state);
 r.reviewedAt=date;
 if(r.approval)r.approval={...r.approval,sourceHash:r.sourceHash,date};
 const [color,label]=states[state];
 const next=source.replace(a.table[0],a.table[1]+'\n\n{/* ax-semantic:'+encodeRecord(r)+' */}\n\n'+nextBody+'\n\n</TreeTable>').replace('title: "'+a.color+' '+a.title+'"','title: "'+color+' '+a.title+'"').replace(a.color+' **'+states[a.state][1]+'**',color+' **'+label+'**');
 await assertSemanticRecords(next,source);
 return next;
}
export async function assertMirrorTransition(next,previous,path,id){
 if(!isMirrorPath(path))return;
 const a=mirrorArticle(previous,path,id,{allowLegacy:true}),b=mirrorArticle(next,path,id);
 if(!a&&!b||a?.legacy&&!b)return;
 if(!a||!b||a.legal!==b.legal||a.id!==b.id)throw Error('SEM_PROTECTED');
 if(a.state==='validated'&&next!==previous)throw Error('SEM_PROTECTED');
 if(!b.item.record){if(next!==previous)throw Error('SEM_RECORD_REQUIRED');return;}
 if(a.legacy&&(b.state!=='draft'||b.item.record.agentVersion!==unifiedVersion||b.item.record.provenance?.sourceFormat!=='legacy-boe-section-no-title'||b.item.record.history?.[0]?.body!==a.item.body))throw Error('SEM_LEGACY_TRANSITION');
 const r=b.item.record;
 if(r.agent!=='LEG-MIRROR'||r.id!==id+':leg-mirror'||r.source!==b.text||r.body!==b.item.body||r.bodyHash!==await hashText(b.item.body)||r.sourceHash!==await hashText(b.text))throw Error('SEM_INVALID');
 if(r.review==='validated'&&(r.approval?.sourceHash!==r.sourceHash||!r.approval?.date))throw Error('SEM_INVALID');
 const checks=await inspectProposal(b.text,b.item.body,{title:b.title,document:id,path});
 if(!['faithful','structure','numbering','header'].every(k=>checks[k]))throw Error('SEM_INVALID');
}
