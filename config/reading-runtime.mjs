import registry from './profiles/reading.json' with {type:'json'};
import published from './assignments.json' with {type:'json'};
import {resolveProfile,resolveAssignment} from './profile-resolver.mjs';
export const readingProfiles=registry;
export const defaultReading=resolveProfile(registry);
const storageKey='astroxmind:reading-assignments:v1';
export function readAssignments(win){
 try{const parsed=JSON.parse(win.localStorage.getItem(storageKey)||'{}');return parsed&&typeof parsed==='object'&&!Array.isArray(parsed)?parsed:{};}catch{return {};}
}
export function assignReading(win,scope,key,id){
 if(!['elements','documents','representations','global'].includes(scope)||typeof key!=='string'||!key||['__proto__','constructor','prototype'].includes(key))throw Error('CONFIG_INVALID_SCOPE');
 if(scope==='global'&&key!=='default')throw Error('CONFIG_INVALID_SCOPE');
 if(id!==null)resolveProfile(registry,id);
 const current=readAssignments(win),next={...current,[scope]:{...current[scope]}};
 if(id===null)delete next[scope][key];else next[scope][key]=id;
 win.localStorage.setItem(storageKey,JSON.stringify(next));
 return next;
}
export function readingFor(win,context={}){
 const local=readAssignments(win);
 const clean=Object.fromEntries(['elements','documents','representations'].map(scope=>[scope,Object.fromEntries(Object.entries(local[scope]&&typeof local[scope]==='object'&&!Array.isArray(local[scope])?local[scope]:{}).filter(([key,id])=>!['__proto__','constructor','prototype'].includes(key)&&typeof id==='string'&&Object.hasOwn(registry.profiles,id)))]));
 return resolveAssignment(registry,{...context,localAssignments:clean,assignments:published.reading,globalProfile:Object.hasOwn(registry.profiles,local.global?.default??'')?local.global.default:undefined});
}
