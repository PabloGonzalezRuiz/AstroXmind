import { defineRouteMiddleware } from '@astrojs/starlight/route-data';
import { getNavigationIndex } from 'virtual:astroxmind/navigation';
import { getNavigationContext } from './lib/navigation/context.mjs';

export const onRequest = defineRouteMiddleware((context) => {
  const route = context.locals.starlightRoute;
  const id = route.entry.data.navigation?.id;
  // Generated error pages and unpublished drafts are outside the public tree.
  if (!id) return;
  const index = getNavigationIndex();
  if (!index.nodes[id]) return;
  context.locals.documentNavigation = getNavigationContext(index, id);
  if (index.nodes[id].ancestors.includes('Fuentes.Legislacion') && !route.toc) {
    route.toc = { minHeadingLevel: 2, maxHeadingLevel: 3, items: [] };
  }
  // The home page also participates, even with Starlight's splash template.
  route.hasSidebar = true;
});
