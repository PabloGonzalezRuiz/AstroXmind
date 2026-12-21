import { reconcileNavigation } from './reconcile.mjs';
import { NAVIGATION_ID_PATTERN } from './index.mjs';

/** Plan only: no files, network or ledger writes. The caller must commit
 * the complete plan against the same revision using an atomic CAS operation.
 */
export function planNavigationTransaction({ entries, issued, revision }, changes) {
  if (typeof revision !== 'string' || !revision.trim()) throw new Error('Transacción: revisión base requerida.');
  if (!Array.isArray(issued) || issued.some(id => typeof id !== 'string' || !NAVIGATION_ID_PATTERN.test(id)) || new Set(issued).size !== issued.length) throw new Error('Transacción: registro inválido.');
  const known = new Set(issued);
  for (const entry of entries) if (!known.has(entry.navigation.id)) throw new Error('Transacción: documento sin reserva.');
  let max = issued.filter(id => /^[0-9a-f]{12}$/.test(id)).reduce((n,id)=>Math.max(n,Number.parseInt(id,16)),0);
  const reserved = [];
  const normalized = changes.map(change => {
    if (!change.create) return { ...change };
    if (change.id !== undefined) throw new Error('Transacción: las altas no pueden elegir un ID emitido.');
    if (++max > 0xffffffffffff) throw new Error('Transacción: espacio hexadecimal agotado.');
    const id = max.toString(16).padStart(12,'0');
    reserved.push(id);
    return { ...change, id };
  });
  const result = reconcileNavigation(entries, normalized, { reservedIds: reserved });
  return { ...result, baseRevision: revision, issued: [...issued, ...reserved], reserved };
}

export function assertNavigationRevision(plan, currentRevision) {
  if (plan.baseRevision !== currentRevision) throw new Error('Transacción: revisión obsoleta; recalcular propuesta.');
}
