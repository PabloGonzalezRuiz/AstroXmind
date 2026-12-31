/* DOM-behavior harness, not a browser/rendering test. */
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import vm from "node:vm";
import {webcrypto} from "node:crypto";
import {session} from "./subnetting-engine.mjs";
const html=readFileSync("systems-lab/subnetting-lab.html","utf8");
const script=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class E {
 constructor(tag="DIV"){this.tagName=tag.toUpperCase();this.children=[];this.handlers={};this.textContent="";this.hidden=false;this.disabled=false;this.attributes={};this.className="";this.value="";this.classList={add:(...xs)=>{this.className=[...new Set([...this.className.split(" ").filter(Boolean),...xs])].join(" ")},toggle:(name,on)=>{let a=new Set(this.className.split(" ").filter(Boolean));if(on)a.add(name);else a.delete(name);this.className=[...a].join(" ")}}}
 append(...nodes){this.children.push(...nodes)} replaceChildren(...nodes){this.children=[...nodes]}
 addEventListener(name,fn){this.handlers[name]=fn} setAttribute(n,v){this.attributes[n]=String(v)}
 focus(){} scrollIntoView(){} reportValidity(){return false}
 click(){if(!this.disabled)this.handlers.click?.()}
}
const initial={level:"exam",type:"mixed",count:"5",seed:"20261227",mode:"training"};
for(const mode of ["training","exam"]){
 const elements=new Map([...html.matchAll(/id="([^"]+)"/g)].map(m=>[m[1],new E()]));
 for(const [id,v] of Object.entries(initial))elements.get(id).value=v;
 elements.get("mode").value=mode;
 const $=id=>elements.get(id);
 let exported=null;
 const document={getElementById:$,createElement:t=>new E(t),addEventListener:()=>{},activeElement:new E()};
 const ctx=vm.createContext({document,performance:{now:()=>1},crypto:webcrypto,Uint32Array,TextEncoder,Blob,URL:{createObjectURL:blob=>{exported=blob;return "blob:local"},revokeObjectURL:()=>{}},setInterval:()=>0,clearInterval:()=>{},setTimeout:()=>0});
 vm.runInContext(script,ctx);
 $("start").click();assert.equal($("game").hidden,false);
 const qs=session(20261227,5,"exam","mixed");
 for(let i=0;i<5;i++){
   assert.equal($("options").children.length,4);assert.equal($("prompt").textContent,qs[i].prompt);
   if(i===2){$("skip").click();continue}
   const ix=i===3?(qs[i].correctIndex+1)%4:qs[i].correctIndex;
   $("options").children[ix].click();
   assert.equal($("feedback").hidden,mode==="exam");
   $("next").click()
 }
 assert.equal($("result").hidden,false);assert.equal($("correct").textContent,3);assert.equal($("wrong").textContent,1);assert.equal($("net").textContent,"2.67 / 5");
 $("export").click();assert.ok(exported);const result=JSON.parse(await exported.text());assert.equal(result.items.length,5);assert.equal(result.score.blank,1);assert.equal(result.synthetic,true);
 $("again").click();assert.equal($("settings").hidden,false);
 console.log(JSON.stringify({mode,score:result.score,export:true,feedbackPolicy:true,restart:true,renderingTest:false}));
}
