import {serializeNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {renderContentBlocks} from '../src/lib/navigation/document-blocks.mjs';
import {gitSha,revision,tree} from './navigation-git-helper.mjs';
export function contentFixture(){
 const pages=[
  ['Root',null,0,'md',[{id:'Root:b1',kind:'markdown',markdown:'Rama de ensayo.'}]],
  ['A','Root',10,'md',[{id:'A:b1',kind:'markdown',markdown:'Texto literal [enlace](doc:B#ref-raiz).'}]],
  ['B','Root',20,'mdx',[
   {id:'B:b1',kind:'markdown',markdown:'- Padre\n  - Hijo'},
   {id:'B:b2',kind:'treetable',markdown:'- Raíz [id=ref-raiz]\n  - Celda'},
   {id:'B:b3',kind:'tree',markdown:'- Nodo\n  - Subnodo'}
  ]],
  ['C','Root',30,'mdx',[{id:'C:b1',kind:'matrix',markdown:'| A | B |\n| :--- | ---: |\n| **x** | y \\| z |'}]],
  ['O','B',10,'mdx',null],
 ];
 const documents=pages.map(([id,parent,order,ext,blocks])=>{
  const path='src/content/docs/'+id+'.'+ext;
  const source='---\ntitle: '+id+'\nnavigation:\n  id: '+id+'\n  parent: '+(parent??'null')+'\n  order: '+order+'\n---\n'+(blocks?renderContentBlocks(blocks,path):'\n<div class="opaco">Contenido opaco sintético.</div>\n');
  return {path,source,sha:gitSha(source)};
 });
 const ledgerSource=serializeNavigationLedger(pages.map(p=>p[0]));
 return {target:'dev/nav-sandbox-test',revision,tree,documents,ledgerSource,ledgerSha:gitSha(ledgerSource)};
}
export function applyContentPlan(snapshot,plan,revision){
 const documents=new Map(snapshot.documents.map(d=>[d.path,d]));
 let ledgerSource=snapshot.ledgerSource;
 for(const f of plan.files)if(f.id)documents.set(f.path,{path:f.path,source:f.markdown,sha:gitSha(f.markdown)});
 else if(f.path==='navigation-ids.json')ledgerSource=f.markdown;
 return {...snapshot,revision,documents:[...documents.values()],ledgerSource,ledgerSha:gitSha(ledgerSource)};
}
