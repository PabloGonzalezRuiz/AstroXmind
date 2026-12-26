import { writeFileSync, readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { addDocumentGraphs } from './document-graph.mjs';
import { writeBranchExports } from './branch-export.mjs';
import { loadNavigation } from './navigation-content.mjs';
import { validateRenderedReferences } from './reference-validation.mjs';

/** @returns {import('astro').AstroIntegration} */
export default function navigationIntegration() {
  let config;
  let index;
  return {
    name: 'astroxmind-navigation',
    hooks: {
      'astro:config:setup': ({ updateConfig, command }) => {
        const moduleId = 'virtual:astroxmind/navigation';
        const resolvedId = '\0' + moduleId;
        updateConfig({ vite: { plugins: [{
          name: 'astroxmind-navigation-index',
          resolveId(id) { if (id === moduleId) return resolvedId; },
          load(id) {
            if (id !== resolvedId) return;
            // Sólo el módulo de una compilación comparte el índice inmutable.
            // El servidor de desarrollo vuelve a leer los cambios en cada consulta.
            const loader = fileURLToPath(new URL('./navigation-content.mjs', import.meta.url));
            const options = { base: config.base, trailingSlash: config.trailingSlash, format: config.build.format };
            const read = `loadNavigation(${JSON.stringify(fileURLToPath(config.root))}, ${JSON.stringify(options)})`;
            const getter = command === 'build'
              ? `const index = ${read}; export function getNavigationIndex() { return index; }`
              : `export function getNavigationIndex() { return ${read}; }`;
            return `import { loadNavigation } from ${JSON.stringify(loader)}; ${getter}`;
          },
        }] } });
      },
      'astro:config:done': ({ config: resolved }) => { config = resolved; },
      'astro:build:start': () => {
        index = loadNavigation(fileURLToPath(config.root), { base: config.base, trailingSlash: config.trailingSlash, format: config.build.format });
      },
      'astro:build:done': ({ dir, logger }) => {
        // Fail if route resolution diverges from this static, single-locale project.
        const files = new Map();
        for (const id of index.traversal) {
          const route = index.nodes[id].url.slice(config.base.replace(/\/$/, '').length).replace(/^\//, '');
          const decoded = decodeURIComponent(route).replace(/\/$/, '');
          const output = config.build.format === 'file' && decoded ? `${decoded}.html` : `${decoded ? decoded + '/' : ''}index.html`;
          if (!existsSync(new URL(output, dir))) throw new Error(`Navegación: falta la página generada para ${id}: ${output}.`);
          const file = new URL(output, dir);
          files.set(id, file);
        }
        // Mantener sólo rutas. Cada fase lee y escribe una página a la vez;
        // los DOM completos no crecen con el número de documentos.
        const pages = {
          get: id => readFileSync(files.get(id), 'utf8'),
          set: (id, html) => writeFileSync(files.get(id), html),
        };
        const references = validateRenderedReferences(index, pages, { annotate: true });
        addDocumentGraphs(index, references.references, pages);
        writeFileSync(new URL('references.json', dir), JSON.stringify(references, null, 2) + '\n');
        logger.info(`Referencias resueltas y verificadas: ${references.references.length}`);
        writeFileSync(new URL('navigation.json', dir), JSON.stringify(index, null, 2) + '\n');
        writeBranchExports(index, pages, dir, config.site, config.base);
        logger.info(`Ramas HTML: ${index.traversal.length} exportaciones`);
        logger.info(`Registro jerárquico: ${index.traversal.length} documentos → navigation.json`);
      },
    },
  };
}
