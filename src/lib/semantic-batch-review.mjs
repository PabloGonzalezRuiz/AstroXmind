import {hashText} from './semantic-core.mjs';
import {renderLab} from './semantic-lab.mjs';
export const reviewEngines=Object.freeze({
 generator:{name:'ChatGPT',version:null,type:'IA generativa',execution:'manual',function:'Proponer estructura semántica'},
 validator:{name:'AstroXmind · renderLab',version:'2',type:'Algoritmo determinista',function:'Comprobar texto leído, sintaxis, cabecera y numeración original'}
});
export async function inspectProposal(source,pmd,provenance){
 const sourceHash=await hashText(source),bodyHash=await hashText(pmd);
 const base={sourceHash,bodyHash,provenance,engines:reviewEngines,review:'draft',mode:'review-only'};
 const lines=pmd.split(/\r?\n/).filter(l=>l.trim());
 const shape=lines.length>0&&lines.every(l=>/^(?: {2})*- \S/.test(l)&&!/[<>{}\x60]/.test(l.replace(/<br\s*\/>/gi,'')));
 const levels=lines.map(l=>l.match(/^ */)[0].length/2);
 const structure=shape&&levels[0]===0&&levels.every((v,i)=>!i||v<=levels[i-1]+1);
 const expected=provenance?.title;
 const headingLine=expected?'- **'+expected+'** [role=heading; readable=false; numbering=none]':null;
 const readableHeading=headingLine?.replace('readable=false','readable=true');
 const descriptorChild=lines[1]?.startsWith('  - **')&&lines[1]?.endsWith('** [role=descriptor; readable=false; numbering=none]');
 const legacyHeader=expected?((lines[0]===headingLine&&levels[1]===0)||(lines[0]===readableHeading&&descriptorChild&&levels[2]===0))&&lines.filter(l=>[headingLine,readableHeading].includes(l.trim())).length===1:true;
 const compact=provenance?.profile==='compact-legislative-root-01';
 const root=lines[0]?.match(/^- \*\*(Artículo \d+) — [^*<>]+\*\* \[role=heading; readable=true; numbering=none\]$/u);
 const header=compact
  ? Boolean(expected&&root?.[1]===expected&&levels[1]===1&&levels.slice(1).every(level=>level>0)
    &&!lines.slice(1).some(line=>/\brole\s*=\s*heading\b/u.test(line)))
  : legacyHeader;
 if(!structure)return {...base,structure:false,faithful:false,numbering:false,header:false};
 const result=renderLab(pmd,source,compact&&header?expected:undefined);
 const original=source.split(/\r?\n/).flatMap(l=>l.match(/^\s*(\d+\.[ªº]|\d+\.|[a-z]\)|[IVXLCDMivxlcdm]+[.)])\s+/u)?.[1]??[]);
 const actual=lines.flatMap(l=>l.includes('numberingOrigin=original')?(l.match(/^\s*- (\d+\\?\.[ªº]|\d+\\?\.|[a-z]\\?\)|[IVXLCDMivxlcdm]+\\?[.)])\s+/u)?.[1]?.replace('\\','')??'INVALID'):[]);
 const numbering=JSON.stringify(original)===JSON.stringify(actual);
 return {...base,structure,faithful:(!compact||header)&&result.faithful,numbering,header};
}
