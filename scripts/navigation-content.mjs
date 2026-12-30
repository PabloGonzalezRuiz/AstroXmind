import { readFileSync, readdirSync } from 'node:fs';
import { resolve, relative, join } from 'node:path';
import { buildNavigationIndex } from '../src/lib/navigation/index.mjs';
import {parseNavigationLedger} from '../src/lib/navigation/identity.mjs';
import {splitDocumentSource, documentUrl, documentExtensions} from '../src/lib/navigation/document-source.mjs';
export {documentUrl};

export function readFrontmatter(source, label) {
  return splitDocumentSource(source,label).data;
}
export function readIssuedIds(filename) {
  return parseNavigationLedger(readFileSync(filename,'utf8'));
}
function filesIn(folder) {
  return readdirSync(folder, { withFileTypes: true }).sort((a,b)=>a.name.localeCompare(b.name,'en')).flatMap(entry => {
    const path = join(folder, entry.name);
    if (entry.isSymbolicLink()) throw new Error(`Navegación: no se admiten enlaces simbólicos en contenido: ${path}.`);
    return entry.isDirectory() ? filesIn(path) : !entry.name.startsWith('_') && documentExtensions.test(entry.name) ? [path] : [];
  });
}
/** Current root locale only. The scope is explicit, excluding maintenance docs and examples. */
export function loadNavigationEntries(root, { base = '/', trailingSlash = 'ignore', format = 'directory' } = {}) {
  const content = resolve(root, 'src/content/docs');
  const issued = new Set(readIssuedIds(resolve(root, 'navigation-ids.json')));
  const entries = filesIn(content).map(file => {
    const source = relative(content, file).replaceAll('\\', '/');
    const data = readFrontmatter(readFileSync(file, 'utf8'), source);
    if (typeof data.navigation?.id === 'string' && !issued.has(data.navigation.id)) throw new Error(`Navegación: ${source}: ID no reservado; ejecutar npm run navigation:id.`);
    return { source, title: data.title, navigation: data.navigation, draft: data.draft, url: documentUrl(source, data.slug, base, trailingSlash, format) };
  });
  return entries;
}
export function loadNavigation(root, options = {}) {
  return buildNavigationIndex(loadNavigationEntries(root, options));
}
