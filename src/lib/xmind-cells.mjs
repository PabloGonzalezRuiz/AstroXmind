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
