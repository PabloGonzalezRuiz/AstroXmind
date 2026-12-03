import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { markerClassifier, prepareDirectory, readDirectory } from './struct-markers.mjs';

const markers = [['Estructura','Convocatoria'],['Estructura','Bloque'],['Niveles','N1'],['Niveles','N2'],['Niveles','N6'],['Representación','Árbol'],['Representación','Tabla árbol'],['Representación','Matriz'],['Estado','Origen RAW']];
const hash = b=>createHash('sha256').update(b).digest('hex');
const catalogue={marcadores:markers.map(([grupo,nombre])=>({grupo,nombre,clave:grupo==='Niveles'?'nivel.'+nombre:grupo.toLowerCase()+'.'+nombre,sha256:hash(nombre)}))};
const resources = new Map(markers.map(([,n],i)=>[`resources/${i}.png`,Buffer.from(n)]));
const sheet={customMarkerGroups:[{id:'g',markers:markers.map(([,name],i)=>({id:`local-${i}`,name:'renamed-'+name,resource:`xap:resources/${i}.png`}))}]};
const classify=markerClassifier(catalogue,sheet,p=>resources.get(p));
const node=(...ids)=>({markers:ids.map(i=>({markerId:`local-${i}`}))});

test('Identidad por bytes, no UUID ni nombre local',()=>{ const result=classify(node(0,2,7,8)); assert.equal(result.level,1); assert.equal(result.type,'Convocatoria'); assert.deepEqual(result.groups.Representación,['Matriz']); assert.equal(result.createsDocument,true); });
test('N6 genérico no exige convocatoria',()=>{const r=classify(node(4));assert.equal(r.level,6);assert.equal(r.type,null);assert.equal(r.createsDocument,true);});
test('Representación sola no crea documento',()=>assert.equal(classify(node(5)).createsDocument,false));
test('Conflicto nivel y tipo',()=>assert.equal(classify(node(0,3)).createsDocument,false));
test('Conflicto varios tipos',()=>assert.equal(classify(node(0,1)).createsDocument,false));
test('Conflicto representaciones',()=>assert.equal(classify(node(2,5,6)).createsDocument,false));
test('Marcador desconocido se conserva',()=>{const r=classify(node(99));assert.equal(r.unknown[0].assignment.markerId,'local-99');assert.equal(r.createsDocument,false);});
test('Marcador duplicado no crea documento',()=>assert.equal(classify(node(2,2)).createsDocument,false));
test('Catálogo de hash ambiguo rechazado',()=>assert.throws(()=>markerClassifier({marcadores:[...catalogue.marcadores,{...catalogue.marcadores[0],clave:'otra'}]},sheet,p=>resources.get(p))));
test('Directorio reversible y rechazo de cambios no conciliados',()=>{
 const row={documentoId:'doc-a',aparicionId:'appearance-a',padreAparicionId:null,nivel:1,codigo:'X',tipo:'contexto',hijos:[]};
 const source={schemaVersion:1,verificacion:{documentos:1},raiz:row};
 const original={...sheet,rootTopic:{id:'a',title:'Original',notes:{plain:{content:'AstroXmind · identidad de origen (no modificar)\n'+JSON.stringify({documentId:'doc-a',appearanceId:'appearance-a',originalCode:'X'})}},...node(0)}};
 const out=prepareDirectory(original,source,catalogue,p=>resources.get(p),()=>{throw Error('No debe añadir recursos');},()=>{throw Error('No debe añadir marcadores');},()=>{throw Error('No debe añadir grupos');});
 const read=()=>readDirectory(out,markerClassifier(catalogue,out,p=>resources.get(p)));
 assert.deepEqual(read(),source); assert.equal(original.rootTopic.markers.length,1);
 out.rootTopic.title='Editado';assert.throws(read,/conciliación/);
});
