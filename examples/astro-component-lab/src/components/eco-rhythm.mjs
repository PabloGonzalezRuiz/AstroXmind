import {defaultReading} from '../../../../config/reading-runtime.mjs';
// Timing applies to automatic transitions only. Legacy plans preserve immediate playback.
export function ecoTransitionMs(previous,next,settings=defaultReading.rhythm){
 if(!previous||!next)return 0;
 if(previous.table!==next.table)return settings.sectionChangeMs;
 if(previous.treeParent===undefined||next.treeParent===undefined)return 0;
 const a=previous.treeKey??previous.key,b=next.treeKey??next.key;
 if(a===b||Number(b)<=Number(a))return settings.sectionChangeMs;
 if(next.originalEnumeration)return next.treeParent===''?settings.sectionChangeMs:settings.originalEnumerationMs;
 const prior=previous.text.trim(),following=next.text.trim();
 const terminal=/[.!?…][»”"')\]]*$/u.test(prior)&&!/\b(?:art|arts|núm|etc)\.$/iu.test(prior);
 if(terminal)return next.treeParent===''?settings.sectionChangeMs:settings.sentenceEndMs;
 const lower=/^[«“"'¿¡(\s]*\p{Ll}/u.test(following);
 if(next.treeParent===a||lower||/[,;:][»”"')\]]*$/u.test(prior))return settings.continuationMs;
 if(next.treeParent===previous.treeParent)return next.treeParent===''?settings.sectionChangeMs:settings.independentSiblingsMs;
 return settings.independentSiblingsMs;
}
// Measure only very quiet contiguous edges, preserving a safety margin for quiet consonants.
// Never alter internal sentence silence or trim a completely silent buffer.
export function pcmEdges(buffer,settings=defaultReading.silence){
 const length=buffer.length,rate=buffer.sampleRate;
 if(!length||!rate||!buffer.numberOfChannels||typeof buffer.getChannelData!=='function')return {start:0,end:length??0,leadingMs:0,trailingMs:0};
 const channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
 const quiet=i=>channels.every(c=>Math.abs(c[i])<=settings.threshold);
 const limit=Math.min(Math.floor(length/3),Math.floor(rate*settings.maxTrimMs/1000)),guard=Math.ceil(rate*settings.safetyMarginMs/1000);
 let lead=0,tail=0;
 while(lead<limit&&quiet(lead))lead++;
 while(tail<limit&&quiet(length-1-tail))tail++;
 if(lead===limit||tail===limit)return {start:0,end:length,leadingMs:0,trailingMs:0};
 return {start:Math.max(0,lead-guard),end:length-Math.max(0,tail-guard),leadingMs:lead*1000/rate,trailingMs:tail*1000/rate};
}
export function residualPauseMs(target,elapsed,leading,trailing){
 return Math.max(0,target-Math.max(0,elapsed)-Math.max(0,leading)-Math.max(0,trailing));
}
