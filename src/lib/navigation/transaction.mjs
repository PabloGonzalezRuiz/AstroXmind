import { reconcileNavigation } from './reconcile.mjs';
import { NAVIGATION_ID_PATTERN } from './index.mjs';
import { createNavigationIdAllocator } from './identity.mjs';

/** Plan only: no files, network or ledger writes. The caller must commit
 * the complete plan against the same revision using an atomic CAS operation.
 */
export function planNavigationTransaction({ entries, issued, revision }, changes) {
  if (typeof revision !== 'string' || !revision.trim()) throw new Error('Transacción: revisión base requerida.');
  if (!Array.isArray(issued) || issued.some(id => typeof id !== 'string' || !NAVIGATION_ID_PATTERN.test(id)) || new Set(issued).size !== issued.length) throw new Error('Transacción: registro inválido.');
  const known = new Set(issued);
  for (const entry of entries) if (!known.has(entry.navigation.id)) throw new Error('Transacción: documento sin reserva.');
  const allocate = createNavigationIdAllocator(issued);
  const reserved = [];
  const aliases = new Map();
  const allocated = changes.map(change => {
    if (!change.create) {
      if (change.tempId !== undefined) throw new Error('Transacción: alias solo permitido en altas.');
      return { ...change };
    }
    if (change.id !== undefined) throw new Error('Transacción: las altas no pueden elegir un ID emitido.');
    const id = allocate();
    if (change.tempId !== undefined) {
      if (typeof change.tempId !== 'string' || !/^@[A-Za-z0-9_-]+$/.test(change.tempId) || aliases.has(change.tempId)) throw new Error('Transacción: alias inválido o duplicado.');
      aliases.set(change.tempId,id);
    }
    reserved.push(id);
    return { ...change, id };
  });
  const normalized = allocated.map(({tempId, ...change}) => {
    if (typeof change.parent !== 'string' || !change.parent.startsWith('@')) return change;
    if (!aliases.has(change.parent)) throw new Error('Transacción: alias de padre desconocido.');
    return { ...change, parent: aliases.get(change.parent) };
  });
  const result = reconcileNavigation(entries, normalized, { reservedIds: reserved });
  return { ...result, baseRevision: revision, issued: [...issued, ...reserved], reserved, aliases: Object.fromEntries(aliases) };
}

export function assertNavigationRevision(plan, currentRevision) {
  if (plan.baseRevision !== currentRevision) throw new Error('Transacción: revisión obsoleta; recalcular propuesta.');
}
