// Conservative ZIP32 subset for public lab fixtures. Never extract paths to disk.
import {createHash} from 'node:crypto';
import {crc32,inflateRawSync} from 'node:zlib';

const MiB=1024*1024;
function check(value){
 if(!value)throw new Error('Unsupported or ambiguous ZIP');
}

export function inventory(input){
 return inspect(input,false);
}

// Additional observed encodings are for diagnostics only, never automatic recovery.
export function diagnosticInventory(input){
 return inspect(input,true);
}

function inspect(input,diagnostic){
 check(input instanceof Uint8Array && input.length>=22 && input.length<=8*MiB);
 const b=Buffer.from(input);
 const u16=i=>b.readUInt16LE(i),u32=i=>b.readUInt32LE(i);
 const end=b.length-22;
 check(u32(end)===0x06054b50 && !u32(end+4) && !u16(end+20));
 const count=u16(end+10),directory=u32(end+16);
 check(count>0 && count<=256 && count===u16(end+8) && directory+u32(end+12)===end);
 const seen=new Set(),records=[];
 let offset=directory,total=0;
 for(let i=0;i<count;i++){
  const c=offset;
  check(c+46<=end && u32(c)===0x02014b50);
  const flags=u16(c+8),method=u16(c+10),size=u32(c+24),packed=u32(c+20);
  const n=u16(c+28),local=u32(c+42);
  check(!(flags & ~(diagnostic?0x80e:0x806)) && (method===8 || (method===0 && size===packed)));
  check(!u16(c+30) && !u16(c+32) && !u16(c+34));
  offset=c+46+n;
  check(n>0 && n<=240 && offset<=end);
  const name=b.toString('latin1',c+46,offset);
  const attr=u32(c+38),folder=name.endsWith('/');
  if(folder)check(diagnostic && attr===16 && !size && !packed && method===0);
  else check(!attr || (diagnostic && attr===0x01800000));
  const path=folder?name.slice(0,-1):name;
  check(path.split('/').every(part=>/^[A-Za-z0-9_-][A-Za-z0-9._-]*$/.test(part) && !part.endsWith('.')));
  check(!seen.has(path.toLowerCase()));
  seen.add(path.toLowerCase());
  total+=size;
  check(size<=4*MiB && total<=16*MiB);
  const start=local+30+n;
  check(start+packed<=directory && u32(local)===0x04034b50 && !u16(local+28));
  const descriptor=Boolean(flags&8);
  const fields=descriptor?10:24;
  check(b.subarray(local+4,local+4+fields).equals(b.subarray(c+6,c+6+fields)));
  if(descriptor){
   const at=start+packed;
   check(method===8 && !u32(local+14) && !u32(local+18) && !u32(local+22));
   check(at+16<=directory && u32(at)===0x08074b50);
   check(b.subarray(at+4,at+16).equals(b.subarray(c+16,c+28)));
  }
  check(b.toString('latin1',local+30,start)===name);
  records.push({descriptor,local,start,packed,size,method,name,crc:u32(c+16)});
 }
 check(offset===end);
 let next=0;
 for(const entry of records.sort((a,b)=>a.local-b.local)){
  check(entry.local===next);
  next=entry.start+entry.packed+(entry.descriptor?16:0);
 }
 check(next===directory);
 // Validate every bound before inflating anything. Never trust a declared output length.
 const files=[];
 for(const {start,packed,size,method,name,crc} of records){
  let bytes=b.subarray(start,start+packed);
  if(method===8){
   const result=inflateRawSync(bytes,{maxOutputLength:Math.max(1,size),info:true});
   check(result.engine.bytesWritten===packed);
   bytes=result.buffer;
  }
  check(bytes.length===size && crc32(bytes)===crc);
  files.push([name,size,createHash('sha256').update(bytes).digest('hex')]);
 }
 return files.sort(([a],[b])=>a<b?-1:a>b?1:0);
}
