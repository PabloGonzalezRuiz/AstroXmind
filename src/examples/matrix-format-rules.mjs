// Values reproduced from the published v0.1 reference, not a private V3 file.
export const formats = [
  ['F00','#ffffff','#222222','14','400','#9ca3af'],
  ['F01','#284872','#ffffff','24','800','#284872'],
  ['F02','#4479ae','#ffffff','18','700','#244E80'],
  ['F03','#dceaf9','#234c80','16','700','#4479ae'],
  ['F04','#e4f2dc','#244a37','14','500','#568e78'],
  ['F05','#ffffff','#333333','13','400','#568e78'],
  ['F06','#fff2a1','#222222','14','500','#222222'],
  ['F07','#eee4fa','#593579','14','600','#9362b3'],
  ['F08','#fff2a1','#222222','16','700','#222222'],
];
const styleFor=code=>{
  const value=formats.find(row=>row[0]===code);
  if(!value)throw new Error(`Unknown format: ${code}`);
  const [,fill,text,size,weight,border]=value;
  return {style:{properties:{'svg:fill':fill,'fo:color':text,'fo:font-size':size,'fo:font-weight':weight,'border-line-color':border}}};
};
const definitions=[['CV','F01',10],['BL','F02',10],['TM','F03',10],['AP','F04',10],['SA','F05',10],['RAW','F06',20],['PR','F07',10],['AP + RAW','F06',30],...formats.slice(1).map(f=>[f[0],f[0],100])];
/** @type {import('../lib/matrix-view.mjs').MatrixColumn[]} */
const columns=[{key:'class',label:'Clase / muestra',kind:'column'},{key:'priority',label:'Prioridad',kind:'column'},{key:'selector',label:'Selector',kind:'leading-column'}];
/** @type {import('../lib/matrix-view.mjs').MatrixProjection} */
export const rulesMatrix={root:{id:'demo-rules',title:'92.Reglas de formato · base v0.1'},columns,visualColumns:[columns[2],columns[0],columns[1]],rows:definitions.map(([selector,code,priority],index)=>{
  const id=`rule-${index+1}`;const topic={id,title:String(selector),raw:{markers:String(selector).split(' + ').map(markerId=>({markerId}))}};
  return {topic,slots:[{columnKey:'priority',status:'resolved',topics:[{id:`${id}-priority`,title:String(priority)}]},{columnKey:'selector',status:'resolved',topics:[topic]},{columnKey:'class',status:'resolved',topics:[{id:`${id}-class`,title:String(code),raw:styleFor(String(code))}]}]};
})};
/** @type {import('../lib/matrix-view.mjs').MatrixProjection} */
export const catalogMatrix={root:{id:'demo-formats',title:'Catálogo de formatos F00–F08'},columns:[{key:'code',label:'Clase',kind:'leading-column'},{key:'sample',label:'Muestra',kind:'column'},{key:'color',label:'Fondo',kind:'column'}],visualColumns:[{key:'code',label:'Clase',kind:'leading-column'},{key:'sample',label:'Muestra',kind:'column'},{key:'color',label:'Fondo',kind:'column'}],rows:formats.map(([code,fill])=>{
  const topic={id:code,title:code};return {topic,slots:[{columnKey:'code',status:'resolved',topics:[topic]},{columnKey:'sample',status:'resolved',topics:[{id:`${code}-sample`,title:`Formato ${code}`,raw:styleFor(code)}]},{columnKey:'color',status:'resolved',topics:[{id:`${code}-color`,title:fill}]}]};
})};

/** @type {import('../lib/matrix-view.mjs').MatrixColumn[]} */
const sampleColumns=[{key:'id',label:'Referencia',kind:'leading-column'},{key:'value',label:'Valor',kind:'column'},{key:'flag',label:'Activo',kind:'column'}];
/** @type {import('../lib/matrix-view.mjs').MatrixProjection} */
export const diagnosticMatrix={root:{id:'demo-diagnostics',title:'Vacíos y diagnósticos'},columns:sampleColumns,visualColumns:sampleColumns,rows:[
  {topic:{id:'case-1',title:'C01'},slots:[{columnKey:'id',status:'resolved',topics:[{id:'case-1',title:'C01'}]},{columnKey:'flag',status:'resolved',topics:[{id:'flag-1',title:'false'}]},{columnKey:'value',status:'resolved',topics:[{id:'value-1',title:'0'}]}]},
  {topic:{id:'case-2',title:'C02'},slots:[{columnKey:'id',status:'resolved',topics:[{id:'case-2',title:'C02'}]},{columnKey:'value',status:'resolved',topics:[{id:'value-2',title:''}]},{columnKey:'flag',status:'missing',topics:[]}]},
  {topic:{id:'case-3',title:'C03'},slots:[{columnKey:'id',status:'resolved',topics:[{id:'case-3',title:'C03'}]},{columnKey:'value',status:'ambiguous',topics:[{id:'value-3a',title:'A'},{id:'value-3b',title:'B'}]},{columnKey:'flag',status:'resolved',topics:[{id:'flag-3',title:'true'}]}]},
],diagnostics:[{code:'MATRIX_CELL_MISSING',detail:'C02 / Activo'},{code:'MATRIX_CELL_DUPLICATE',detail:'C03 / Valor'}]};

/** Synthetic examples: root labels and column headings are independent. */
const labelColumns = [
  {key:'leading',label:'Encabezado principal',kind:/** @type {const} */('leading-column')},
  {key:'one',label:'Etiqueta 1',kind:/** @type {const} */('column')},
  {key:'two',label:'Etiqueta 2',kind:/** @type {const} */('column')},
];
/** @param {'merged'|'unmerged'} borders @returns {import('../lib/matrix-view.mjs').MatrixProjection} */
export function labelsMatrix(borders) {
  const id='demo-labels-'+borders;
  return {root:{id,title:'Matrix con etiquetas',raw:{structureClass:'org.xmind.ui.spreadsheet',labels:['Etiqueta del nodo']}},presentation:{borders},columns:labelColumns,visualColumns:labelColumns,rows:['Fila A','Fila B'].map((title,index)=>{
    const topic={id:id+'-'+index,title};
    return {topic,slots:[{columnKey:'leading',status:'resolved',topics:[topic]},{columnKey:'one',status:'resolved',topics:[{id:topic.id+'-one',title:'Contenido 1'}]},{columnKey:'two',status:'resolved',topics:[{id:topic.id+'-two',title:'Contenido 2'}]}]};
  })};
}

/** @param {'rows'|'columns'} orientation @param {'merged'|'unmerged'} cellMerging @returns {import('../lib/matrix-view.mjs').MatrixProjection} */
export function simpleMatrix(orientation,cellMerging){
  /** @type {import('../lib/matrix-view.mjs').MatrixColumn[]} */
  const columns=[{key:'p0',label:'',kind:'leading-column'},{key:'p1',label:'',kind:'column'},{key:'p2',label:'',kind:'column'}];
  return {root:{id:`demo-${orientation}-${cellMerging}`,title:`${orientation==='rows'?'Filas':'Columnas'} · ${cellMerging==='merged'?'menos bordes':'más bordes'}`},orientation,cellMerging,layout:'positional',columns,visualColumns:columns,rows:[1,2,3,4,5].map(n=>{
    const topic={id:`topic-${n}`,title:`Tema ${n}`};
    return {topic,slots:columns.map((column,i)=>({columnKey:column.key,status:i===0||n===3?'resolved':'missing',topics:i===0?[topic]:n===3?[{id:`topic-${n}-${i}`,title:`Subtema ${i}`}]:[]}))};
  })};
}
