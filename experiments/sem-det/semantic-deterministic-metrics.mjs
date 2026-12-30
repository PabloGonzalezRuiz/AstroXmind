// Compare exact legal token boundary offsets and depth on aligned spans.
export function compareSegments(candidate,reference){
 function spans(pmd){let offset=0;const out=[];for(const line of pmd.split('\n')){if(/role=(heading|descriptor)/.test(line))continue;const m=line.match(/^( *)- (.*?) \[[^\]]+\]$/);if(!m)throw Error('Noncanonical line');const words=m[2].replace(/<br \/>/g,' ').replace(/\\([.)])/g,'$1').trim().split(/\s+/);out.push({start:offset,end:offset+words.length,depth:m[1].length/2,text:words.join(' ')});offset+=words.length;}return out;}
 const a=spans(candidate),b=spans(reference);if(a.map(x=>x.text).join(' ')!==b.map(x=>x.text).join(' '))throw Error('Unaligned literal');
 const ends=new Set(b.slice(0,-1).map(x=>x.end)),pred=a.slice(0,-1),hits=pred.filter(x=>ends.has(x.end)).length;
 const exact=a.filter(x=>b.some(y=>x.start===y.start&&x.end===y.end&&x.depth===y.depth)).length;
 return {boundaryPrecision:hits/Math.max(1,pred.length),boundaryRecall:hits/Math.max(1,ends.size),exactSpanDepthRecall:exact/Math.max(1,b.length),hits,referenceBoundaries:ends.size};
}
