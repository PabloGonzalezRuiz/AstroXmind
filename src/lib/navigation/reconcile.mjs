import { buildNavigationIndex, NAVIGATION_ID_PATTERN } from './index.mjs';

/** Pure reconciliation. New documents must have a reserved identity before planning.
 * Incoming entries are explicit changes, never an authoritative deletion list.
 * Existing content and URLs are preserved; persistence is a separate transaction.
 */
export function reconcileNavigation(entries, changes, { reservedIds = [] } = {}) {
  buildNavigationIndex(entries);
  const reserved = new Set(reservedIds);
  const candidate = new Map(entries.map(entry => [entry.navigation.id, { ...entry, navigation: { ...entry.navigation } }]));
  const seen = new Set();
  const operations = [];
  for (const change of changes) {
    const { id, parent, order } = change;
    if (typeof id !== 'string' || !NAVIGATION_ID_PATTERN.test(id)) throw new Error('Reconciliación: ID inválido.');
    if (seen.has(id)) throw new Error('Reconciliación: ID duplicado ' + id);
    seen.add(id);
    if (!Object.hasOwn(change, 'parent') || !Object.hasOwn(change,'order') || (order !== null && (!Number.isSafeInteger(order) || order < 0)) || (change.create && order === null)) throw new Error('Reconciliación: padre y orden explícitos requeridos.');
    const previous = candidate.get(id);
    if (previous) {
      if (change.create) throw new Error('Reconciliación: alta con ID existente ' + id);
      const before = previous.navigation;
      if (before.parent !== parent || (before.order??null) !== order) {
        operations.push({ type: 'update', id, before: { parent: before.parent, order: before.order ?? null }, after: { parent, order } });
        const navigation={...before,parent};
        if(order===null)delete navigation.order;else navigation.order=order;
        candidate.set(id,{...previous,navigation});
      }
    } else {
      if (!change.create || !reserved.has(id)) throw new Error('Reconciliación: ID desconocido o no reservado ' + id);
      const { title, url, source } = change.create;
      candidate.set(id, { title, url, source, navigation: { id, parent, order } });
      operations.push({ type: 'create', id, after: { parent, order } });
    }
  }
  const result = [...candidate.values()];
  const index = buildNavigationIndex(result);
  operations.sort((a,b) => a.id.localeCompare(b.id,'en'));
  return { entries: result, index, operations };
}
