// Timing applies to automatic transitions only. Legacy plans preserve immediate playback.
export function ecoTransitionMs(previous,next){
 if(!previous||!next)return 0;
 if(previous.table!==next.table)return 450;
 if(previous.treeParent===undefined||next.treeParent===undefined)return 0;
 const a=previous.treeKey??previous.key,b=next.treeKey??next.key;
 if(a===b||Number(b)<=Number(a))return 450;
 if(next.treeParent===a)return 60;
 if(next.treeParent===previous.treeParent)return next.treeParent===''?450:100;
 return next.treeParent===''?450:250;
}
// Measure only very quiet contiguous edges, preserving a safety margin for quiet consonants.
// Never alter internal sentence silence or trim a completely silent buffer.
export function pcmEdges(buffer){
 const length=buffer.length,rate=buffer.sampleRate;
 if(!length||!rate||!buffer.numberOfChannels||typeof buffer.getChannelData!=='function')return {start:0,end:length??0,leadingMs:0,trailingMs:0};
 const channels=Array.from({length:buffer.numberOfChannels},(_,i)=>buffer.getChannelData(i));
 const quiet=i=>channels.every(c=>Math.abs(c[i])<=0.0005);
 const limit=Math.min(Math.floor(length/3),Math.floor(rate*.35)),guard=Math.ceil(rate*.025);
 let lead=0,tail=0;
 while(lead<limit&&quiet(lead))lead++;
 while(tail<limit&&quiet(length-1-tail))tail++;
 if(lead===limit||tail===limit)return {start:0,end:length,leadingMs:0,trailingMs:0};
 return {start:Math.max(0,lead-guard),end:length-Math.max(0,tail-guard),leadingMs:lead*1000/rate,trailingMs:tail*1000/rate};
}
export function residualPauseMs(target,elapsed,leading,trailing){
 return Math.max(0,target-Math.max(0,elapsed)-Math.max(0,leading)-Math.max(0,trailing));
}
