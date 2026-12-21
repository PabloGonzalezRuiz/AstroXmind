// Canonical TreeTable palette shared with the wiki appearance selector.
import config from '../../config/profiles/device-tcl.json' with {type:'json'};
import {describeCell} from './xmind-cells.mjs';

const palette=config.profiles.contrast;
const type=config.typography;
const nativeColor=color=>color.toUpperCase()+'FF';
const structuralGray=config.structuralBackground; // TT-GRAY-01.
function contrastProperties(level,{structural=false,bold=false,align='left'}={}){
 const depth=Math.max(0,Math.min(level,palette.levels.length-1));
 return {
  'fo:font-family':type.family[0],'fo:font-size':String(type.sizeRem*16),
  'fo:font-weight':String(bold?type.boldWeight:type.normalWeight),'fo:font-style':'normal',
  'fo:color':nativeColor(palette.foreground),'fo:text-align':align,
  'svg:fill':nativeColor(structural?structuralGray:palette.levels[depth]),'fill-pattern':'solid',
  'border-line-color':nativeColor(palette.borders[depth]),'border-line-pattern':'solid','border-line-width':'1'
 };
}
export function xmindCellStyles(cells,selected=new Map()){
 const parents=new Set(cells.map(c=>c.parent));
 return new Map(cells.map(cell=>{
  const {html,descriptive,numbering}=describeCell(cell);
  const number=numbering==='original-structural';
  const structural=cell.role==='heading'||descriptive||number;
  const fallback=contrastProperties(cell.level,{
   structural,bold:structural||/^<(?:strong|b)>[\s\S]*<\/(?:strong|b)>$/.test(html),
   align:number?'center':cell.role!=='heading'&&parents.has(cell.key)?'right':'left'
  });
  const explicit=selected.get(cell.key)??(cell.role==='heading'?selected.get(''):undefined);
  // A complete preview style is authoritative, even Original or XMind Color.
  // Partial or absent preview styles must never leave invisible text.
  const defined=Object.fromEntries(Object.entries(explicit??{}).filter(([,v])=>v!==undefined&&v!==''));
  const properties=defined['fo:color']&&defined['svg:fill']?defined:{...fallback,...defined};
  return [cell.key,properties];
 }));
}
export function xmindTopicStyle(level,options={}){
 return {id:crypto.randomUUID(),properties:contrastProperties(level,options)};
}
export function xmindExportTheme(cells=[],styles=new Map(),idFor=()=>crypto.randomUUID()){
 const theme={map:{id:idFor('map'),properties:{'svg:fill':'#000000'}}};
 for(const [category,level] of [['centralTopic',0],['mainTopic',1],['subTopic',2],['level3',3]]){
  const candidate=cells.find(c=>Math.min(c.level,3)===level&&c.role!=='descriptor'&&c.numberingOrigin!=='original');
  const properties={...contrastProperties(level),...(candidate?styles.get(candidate.key):{}),
   'fo:text-align':'left','fo:font-weight':String(type.normalWeight)};
  theme[category]={id:idFor(category),properties};
 }
 return theme;
}
