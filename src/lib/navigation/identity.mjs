import {NAVIGATION_ID_PATTERN} from './index.mjs';
export function validateIssuedIds(issued) {
  if (!Array.isArray(issued) || issued.some(id=>typeof id!=='string'||!NAVIGATION_ID_PATTERN.test(id)) || new Set(issued).size!==issued.length) throw Error('Navegación: registro de IDs emitidos inválido.');
  return issued;
}
export function parseNavigationLedger(source) {
  const ledger=JSON.parse(source);
  if(ledger?.version!==1)throw Error('Navegación: versión de registro inválida.');
  return validateIssuedIds(ledger.issued);
}
export function serializeNavigationLedger(issued) {
  return JSON.stringify({version:1,issued:validateIssuedIds(issued)},null,2)+'\n';
}
/** Shared pure allocator; caller owns reservation and concurrency. */
export function createNavigationIdAllocator(issued) {
  validateIssuedIds(issued);
  let max = issued.filter(id => /^[0-9a-f]{12}$/.test(id)).reduce((n,id)=>Math.max(n,Number.parseInt(id,16)),0);
  return () => {
    if (max >= 0xffffffffffff) throw new Error('Navegación: espacio hexadecimal de IDs agotado.');
    return (++max).toString(16).padStart(12,'0');
  };
}
