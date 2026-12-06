/**
 * Read-only presentation adapter for the native Matrix projection from TS-CORE-06.4.
 * @typedef {{id:string|null,title:string|null,raw?:Record<string,unknown>}} MatrixTopic
 * @typedef {{key:string,label:string,kind:'leading-column'|'column'}} MatrixColumn
 * @typedef {{columnKey:string,status:'resolved'|'missing'|'ambiguous',topics:MatrixTopic[]}} MatrixSlot
 * @typedef {{topic:MatrixTopic,slots:MatrixSlot[]}} MatrixRow
 * @typedef {{root:MatrixTopic,columns:MatrixColumn[],visualColumns:MatrixColumn[],rows:MatrixRow[],orientation?:'rows'|'columns',cellMerging?:'merged'|'unmerged',layout?:'labeled'|'positional',presentation?:{borders?:'merged'|'unmerged'},diagnostics?:{code:string,detail:string}[]}} MatrixProjection
 */

/** @param {unknown} value */
const record = value => value !== null && typeof value === 'object' && !Array.isArray(value) ? /** @type {Record<string,unknown>} */ (value) : {};
/** @param {unknown} value */
const color = value => typeof value === 'string' && /^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i.test(value) ? value : null;

/** Interpret only known, bounded literal style properties. Do not execute CSS or infer theme inheritance. @param {MatrixTopic} topic */
export function matrixTopicStyle(topic) {
  const props = record(record(topic.raw?.style).properties);
  const css = /** @type {string[]} */ ([]);
  const fill = color(props['svg:fill']);
  const text = color(props['fo:color']);
  const border = color(props['border-line-color']);
  if(fill) css.push(`background-color:${fill}`);
  if(text) css.push(`color:${text}`);
  if(border) css.push(`border-color:${border}`);
  const size=props['fo:font-size'];
  if(typeof size==='string' && /^\d{1,2}(?:\.\d)?(?:pt)?$/.test(size) && Number.parseFloat(size)>=8 && Number.parseFloat(size)<=32) css.push(`font-size:${Number.parseFloat(size)}pt`);
  const weight=props['fo:font-weight'];
  if(typeof weight==='string' && /^[1-9]00$/.test(weight)) css.push(`font-weight:${weight}`);
  if(props['fo:font-style']==='italic') css.push('font-style:italic');
  const decoration=props['fo:text-decoration'];
  if(typeof decoration==='string' && ['underline','line-through','line-through underline','underline line-through'].includes(decoration)) css.push(`text-decoration:${decoration}`);
  return css.join(';');
}

/** @param {MatrixTopic} topic */
export function matrixMarkers(topic){
  const markers=topic.raw?.markers;
  return Array.isArray(markers) ? markers.map(m=>record(m).markerId).filter(id=>typeof id==='string' && id.length>0) : [];
}

/** @param {MatrixProjection} matrix */
export function matrixView(matrix) {
  const keys=new Set(matrix.columns.map(c=>c.key));
  if(keys.size!==matrix.columns.length) throw new Error('MATRIX_DUPLICATE_COLUMN: Matrix: claves de columna duplicadas');
  const leading=matrix.columns.filter(c=>c.kind==='leading-column');
  if(leading.length!==1) throw new Error('MATRIX_LEADING_COLUMN: Matrix: se requiere una columna principal');
  const byKey=new Map(matrix.columns.map(c=>[c.key,c]));
  const order=matrix.visualColumns.map(c=>c.key);
  if(order.length!==keys.size || new Set(order).size!==keys.size || order.some(k=>!keys.has(k)) || order[0]!==leading[0].key) throw new Error('MATRIX_VISUAL_ORDER: Matrix: orden visual incompatible');
  const columns=order.map(k=>byKey.get(k)).filter(c=>c!==undefined);
  const rows=matrix.rows.map(row=>({topic:row.topic,slots:columns.map(column=>{
    const matches=row.slots.filter(s=>s.columnKey===column.key);
    if(matches.length!==1) return {column,status:matches.length?'ambiguous':'missing',topics:matches.flatMap(m=>m.topics)};
    const slot=matches[0];
    const status=slot.status==='resolved'&&slot.topics.length===1?'resolved':slot.topics.length>1||slot.status==='ambiguous'?'ambiguous':'missing';
    return {column,status,topics:slot.topics};
  })}));
  return {columns,rows};
}

/** Presentation metadata is separate from semantic topics and column-slot identity. @param {MatrixProjection} matrix */
export function matrixPresentation(matrix) {
  const raw=record(matrix.root.raw);
  const extensions=Array.isArray(raw.extensions)?raw.extensions:[];
  const extended=extensions.find(e=>record(e).provider==='org.xmind.ui.extended-style');
  const nativeBorders=record(record(extended).content)['matrix-cell-merging'];
  const borders=matrix.cellMerging ?? matrix.presentation?.borders ?? (nativeBorders==='unmerged'?'unmerged':raw.structureClass==='org.xmind.ui.spreadsheet'||raw.structureClass==='org.xmind.ui.spreadsheet.column'?'merged':'unmerged');
  const labels=Array.isArray(raw.labels)?raw.labels.filter(label=>typeof label==='string'):[];
  return {borders,labels,orientation:matrix.orientation==='columns'||(matrix.orientation===undefined&&raw.structureClass==='org.xmind.ui.spreadsheet.column')?'column':'row'};
}

/** Derive display coordinates from slots, keeping the original identities and associations. @param {MatrixProjection} matrix */
export function matrixGrid(matrix){
  const {columns,rows}=matrixView(matrix);
  const presentation=matrixPresentation(matrix);
  const vertical=presentation.orientation==='column';
  const positional=matrix.layout==='positional';
  const slots=rows.map(row=>row.slots.map((slot,i)=>({...slot,leading:i===0,span:1,hidden:false})));
  if(positional&&presentation.borders==='merged') for(const row of slots){
    let last=row.length-1;
    while(last>0&&row[last].status==='missing'&&row[last].topics.length===0) last--;
    row[last].span=row.length-last;
    for(let i=last+1;i<row.length;i++) row[i].hidden=true;
  }
  return {presentation,vertical,positional,columns,rows:vertical?columns.map((column,i)=>({label:column.label,key:column.key,topicId:null,cells:slots.map(row=>row[i])})):rows.map((row,i)=>({label:'',key:'',topicId:row.topic.id,cells:slots[i]}))};
}
