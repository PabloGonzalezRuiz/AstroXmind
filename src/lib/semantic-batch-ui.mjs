import {planSemanticBatch} from './semantic-batch-plan.mjs';
export function installSemanticBatch(root,inventory){
 const scope=root.querySelector('[data-scope]'),target=root.querySelector('[data-target]'),state=root.querySelector('[data-state]'),out=root.querySelector('[data-manifest]'),status=root.querySelector('[data-status]');
 const options=()=>[...new Set(inventory.objects.flatMap(o=>scope.value==='branch'?o.branchIds??[]:scope.value==='document'?[o.document]:[]))].sort();
 function targets(){target.replaceChildren();for(const id of options()){const el=root.ownerDocument.createElement('option');el.value=id;el.textContent=id;target.append(el);}target.disabled=scope.value==='catalog'||!target.options.length;render();}
 function render(){
  if(scope.value!=='catalog'&&!target.value){status.textContent='Sin asociaciones verificadas para este ámbito.';out.textContent='';for(const name of ['candidates','excluded','conflicts'])root.querySelector('[data-'+name+']').replaceChildren();return;}
  const plan=planSemanticBatch(inventory.objects,{scope:scope.value,target:target.value,states:state.value==='all'?undefined:[state.value]});
  const issues=inventory.issues.filter(i=>scope.value==='catalog'||scope.value==='document'&&i.document===target.value||scope.value==='branch'&&inventory.documents.some(d=>d.id===i.document&&d.branchIds.includes(target.value)));
  for(const name of ['candidates','excluded','conflicts']){
   const list=root.querySelector('[data-'+name+']');list.replaceChildren();
   for(const item of plan[name]){const li=root.ownerDocument.createElement('li');li.textContent=(item.id??'Sin ID')+(item.reason?' — '+item.reason:' — revisión '+item.revision);list.append(li);}
  }
  status.textContent=plan.candidates.length+' candidatos · '+plan.excluded.length+' excluidos · '+plan.conflicts.length+' conflictos · '+issues.length+' incidencias de inventario';
  out.textContent=JSON.stringify({...plan,inventoryIssues:issues},null,2);
 }
 scope.addEventListener('change',targets);target.addEventListener('change',render);state.addEventListener('change',render);targets();
}
