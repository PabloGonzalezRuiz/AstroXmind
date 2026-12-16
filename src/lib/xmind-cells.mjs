import {parse} from 'node-html-parser';

// Las filas visuales agrupan ramas. La clave numérica conserva el orden de origen.
export function orderedCells(rows){
  return rows.flat().sort((a,b)=>Number(a.key)-Number(b.key));
}

export function topicTitle(html){
  return html.split(/<br\s*\/?>\r?\n?/gi).map(line=>parse(line).text).join('\n');
}

// Sólo etiquetas completas. Cada consumidor decide si admite espacios exteriores.
export const originalPattern=/^(?:[1-9]\d*\.[ºª]|(?:\d+(?:\.\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]|[IVXLCDMivxlcdm]+)[.)])$/u;
export const structuralMarker=title=>originalPattern.test(title);
export const arabicCounter=label=>/^\d+\.$/.test(label);
export const descriptiveCell=cell=>cell.role==='descriptor'||!cell.readable;

// Los datos se derivan una vez. Cada formato decide qué numeraciones admite.
export function describeCell(cell){
  const html=cell.originalLabelHtml??cell.labelHtml;
  const numbering=cell.numberingOrigin==='original'?'original-structural':
    !cell.numberLabel?'none':arabicCounter(cell.numberLabel)?'editorial-arabic':'editorial-text';
  return {html,title:topicTitle(html),numbering,descriptive:descriptiveCell(cell)};
}
