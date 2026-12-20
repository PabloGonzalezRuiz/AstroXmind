import {convert} from './json05-convert.mjs';

// A provider-independent JSON-05 -> PMD interface, also importable in browsers.
// Source is optional. Without it, fidelity to an external document is unverified.
export function json05ToPmd(input, source) {
  const data = typeof input === 'string' ? JSON.parse(input) : input;
  if (data?.estado !== 'OK') throw Error('review-required or invalid state');
  const sourceVerified = typeof source === 'string' && source.trim().length > 0;
  if (source !== undefined && !sourceVerified) throw Error('invalid-source');
  if (sourceVerified) source = source.replace(/^=== 07 · Objetivo ===\r?\n/u, '');
  else {
    let count = 0;
    function words(n, depth = 0) {
      if (++count > 10000 || depth > 512 || !n || typeof n.texto !== 'string' || !Array.isArray(n.hijos)) throw Error('invalid or oversized tree');
      return [...(n.tipo === 'descriptor' ? [] : [n.texto]), ...n.hijos.flatMap(c => words(c, depth + 1))];
    }
    if (!Array.isArray(data.nodos)) throw Error('invalid nodes');
    source = [data.titulo, ...data.nodos.map(n => words(n).join(' '))].join('\n');
  }
  return {pmd: convert(data,source)+'\n', sourceVerified};
}
