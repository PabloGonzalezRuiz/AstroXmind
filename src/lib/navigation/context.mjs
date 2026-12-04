import { getNode, getParent, getChildren, getAncestors } from './index.mjs';

/**
 * Reading order is pre-order across the entire public tree, not just siblings.
 * @param {import('./types').NavigationIndex} index
 * @param {string} id
 * @returns {import('./types').NavigationContext}
 */
export function getNavigationContext(index, id) {
  const current = getNode(index, id);
  const position = index.traversal.indexOf(id);
  const ancestors = getAncestors(index, id);
  // Una norma es un recorrido autónomo cuando se abre desde Fuentes.
  const legislation = ancestors.find(node => /\/fuentes\/legislacion\/$/.test(node.url));
  const source = legislation && [...ancestors, current].find(node => node.parent === legislation.id);
  const previous = position > 0 ? getNode(index, index.traversal[position - 1]) : null;
  const next = position + 1 < index.traversal.length ? getNode(index, index.traversal[position + 1]) : null;
  const inSource = node => !source || (node && (node.id === source.id || node.ancestors.includes(source.id)));
  return {
    index, current,
    breadcrumbs: [...ancestors, current],
    parent: getParent(index, id),
    children: getChildren(index, id),
    previous: inSource(previous) ? previous : null,
    next: inSource(next) ? next : null,
  };
}
