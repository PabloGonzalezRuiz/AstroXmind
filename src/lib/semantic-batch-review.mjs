import {hashText} from './semantic-core.mjs';
import {renderLab} from './semantic-lab.mjs';
export const reviewEngines=Object.freeze({
 generator:{name:'ChatGPT',version:null,type:'IA generativa',execution:'manual',function:'Proponer estructura semántica'},
 validator:{name:'AstroXmind · renderLab',version:'1',type:'Algoritmo determinista',function:'Comprobar texto leído, sintaxis y numeración original'}
});
export async function inspectProposal(source,pmd,provenance){
 const sourceHash=await hashText(source),bodyHash=await hashText(pmd);
 const base={sourceHash,bodyHash,provenance,engines:reviewEngines,review:'draft',mode:'review-only'};
 const lines=pmd.split(/\r?\n/).filter(l=>l.trim());
 const shape=lines.length>0&&lines.every(l=>/^(?: {2})*- \S/.test(l)&&!/[<>{}\x60]/.test(l));
 const levels=lines.map(l=>l.match(/^ */)[0].length/2);
 const structure=shape&&levels[0]===0&&levels.every((v,i)=>!i||v<=levels[i-1]+1);
 if(!structure)return {...base,structure:false,faithful:false,numbering:false};
 const result=renderLab(pmd,source);
 const original=source.split(/\r?\n/).flatMap(l=>l.match(/^\s*(\d+\.|[a-z]\))\s+/u)?.[1]??[]);
 const actual=lines.flatMap(l=>l.includes('numberingOrigin=original')?(l.match(/^\s*- (\d+\\?\.|[a-z]\\?\))\s+/u)?.[1]?.replace('\\','')??'INVALID'):[]);
 const numbering=JSON.stringify(original)===JSON.stringify(actual);
 return {...base,structure,faithful:result.faithful,numbering};
}
