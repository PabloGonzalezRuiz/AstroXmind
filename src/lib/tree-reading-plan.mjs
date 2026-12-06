import {reportFailure} from './diagnostics.mjs';
import {parseTreeReadingPlan} from '../../examples/astro-component-lab/src/components/tree-reading-core.mjs';
export {treeReadingRange} from '../../examples/astro-component-lab/src/components/tree-reading-core.mjs';

/** Read the model's semantic projection, not the visible cells (which may be
 * detached by folding). Keys are scoped to this particular table instance. */
export function readTreeReadingPlan(table) {
  try {
    return parseTreeReadingPlan(table.getAttribute('data-tree-reading-plan'));
  }catch{
    reportFailure(table.ownerDocument.defaultView,'lectura.audio','TTS_TREE_PLAN_INVALID','expected');
    throw Error('TTS_TREE_PLAN_INVALID: Plan de lectura de tabla no válido.');
  }
}
