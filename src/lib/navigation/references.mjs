import { getNode, NAVIGATION_ID_PATTERN } from './index.mjs';
export const REFERENCE_TARGET_PATTERN = /^ref-[a-z][a-z0-9-]*$/;
export function parseDocumentReference(value) {
  const match = typeof value === 'string' && value.match(/^doc:([^#]+)(?:#(ref-[a-z][a-z0-9-]*))?$/);
  if (!match || !NAVIGATION_ID_PATTERN.test(match[1])) throw new Error(`Referencia documental inválida: ${value}. Usar doc:doc-000001 o doc:Constitucion1978.Articulo001#ref-apartado.`);
  return { documentId: match[1], fragment: match[2] ?? null };
}
export function resolveDocumentReference(index, value) {
  const { documentId, fragment } = parseDocumentReference(value);
  const node = getNode(index, documentId);
  return { documentId, fragment, href: node.url + (fragment ? '#' + fragment : '') };
}
