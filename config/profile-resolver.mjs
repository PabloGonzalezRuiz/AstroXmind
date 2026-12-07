const object=value=>value!==null&&typeof value==='object'&&!Array.isArray(value);
function merge(base,override){
 const result={...base};
 for(const [key,value] of Object.entries(override)){
  if(['__proto__','constructor','prototype'].includes(key))throw Error('CONFIG_INVALID_KEY');
  if(key==='extends')continue;
  result[key]=object(value)?merge(object(base[key])?base[key]:{},value):value;
 }
 return result;
}
export function resolveProfile(registry,id=registry.defaultProfile,visited=new Set()){
 if(!Object.hasOwn(registry.profiles,id))throw Error('CONFIG_UNKNOWN_PROFILE: '+id);
 if(visited.has(id))throw Error('CONFIG_PROFILE_CYCLE: '+id);
 const entry=registry.profiles[id];
 if(!object(entry))throw Error('CONFIG_INVALID_PROFILE');
 const ancestors=new Set(visited).add(id);
 return merge(entry.extends?resolveProfile(registry,entry.extends,ancestors):{},entry);
}
// Runtime choices use stable element/document identities, never DOM row numbers.
export function resolveAssignment(registry,{elementId,documentId,representation,sessionProfile,globalProfile,localAssignments={},assignments={}}={}){
 const own=(map,key)=>typeof key==='string'&&map&&Object.hasOwn(map,key)?map[key]:undefined;
 const candidates=[sessionProfile,own(localAssignments.elements,elementId),own(assignments.elements,elementId),own(localAssignments.documents,documentId),own(assignments.documents,documentId),own(localAssignments.representations,representation),own(assignments.representations,representation),globalProfile,assignments.global?.default,registry.defaultProfile];
 const id=candidates.find(value=>typeof value==='string'&&value.length);
 return {id,settings:resolveProfile(registry,id)};
}
