import assert from "node:assert/strict";
import {writeFileSync} from "node:fs";
import {ipToInt,intToIp,subnet,prefixFromMask,minPrefix,exercise,session,evaluate,types,levels} from "./subnetting-engine.mjs";
const fixtures=[["192.168.7.154",26,"192.168.7.128","192.168.7.191",62],["172.20.47.150",20,"172.20.32.0","172.20.47.255",4094],["10.70.12.3",23,"10.70.12.0","10.70.13.255",510],["255.255.255.255",32,"255.255.255.255","255.255.255.255",null],["0.0.0.0",0,"0.0.0.0","255.255.255.255",4294967294]];
for(const [ip,p,network,end,hosts] of fixtures){let v=subnet(ip,p);assert.equal(v.network,network);assert.equal(v.end,end);assert.equal(v.hosts,hosts)}
for(let p=0;p<=32;p++){let s=subnet("192.0.2.123",p);assert.equal(prefixFromMask(s.mask),p)}
for(const x of ["256.0.0.1","1.2.3","1.2.3.4.5","001.1.2.3","-1.0.0.1"])assert.throws(()=>ipToInt(x));
assert.throws(()=>prefixFromMask("255.0.255.0"));assert.throws(()=>subnet("1.2.3.4",33));assert.equal(intToIp(ipToInt("255.255.255.255")),"255.255.255.255");assert.equal(minPrefix(126),25);assert.equal(minPrefix(127),24);
const all=[],counts={},distribution=[0,0,0,0];
for(let type of Object.keys(types)){counts[type]=0;for(let i=0;i<500;i++){let level=["basic","exam","advanced"][i%3],q=exercise(20261227^i,i,level,type);assert.deepEqual(q,exercise(20261227^i,i,level,type));assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>x.text)).size,4);assert.equal(q.options.filter(x=>x.tag==="correct").length,1);assert.equal(q.options[q.correctIndex].tag,"correct");assert.ok(q.knowledge.length);assert.equal(q.synthetic,true);distribution[q.correctIndex]++;counts[type]++;all.push(q)}}
for(let level of Object.keys(levels)){let q=session(20261227,20,level);assert.equal(q.length,20);assert.equal(new Set(q.map(x=>x.id)).size,20);assert.equal(new Set(q.map(x=>x.prompt)).size,20);assert.equal(evaluate(q,q.map(x=>x.correctIndex)).net,20);assert.equal(evaluate(q,q.map(()=>null)).blank,20);assert.equal(evaluate(q,q.map(x=>(x.correctIndex+1)%4)).net,-20/3)}
writeFileSync("systems-lab/generated-test.json", JSON.stringify(all));console.log(JSON.stringify({fixtures:fixtures.length,maskRoundtrip:33,types:Object.keys(counts).length,questions:all.length,counts,distribution,sessionLevels:3,scoreTests:9}));
