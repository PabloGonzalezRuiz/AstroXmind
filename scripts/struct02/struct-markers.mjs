import { createHash } from 'node:crypto';

const digest = bytes => createHash('sha256').update(bytes).digest('hex');
const editorial = new Map(Object.entries({ Convocatoria: 1, Bloque: 2, Tema: 3, Apartado: 4, Subapartado: 5 }));

/** Index only verified resources. Marker UUIDs are scoped to a sheet. */
export function markerClassifier(catalogue, sheet, resourceBytes) {
  const hashes = new Map(), keys = new Set(), definitions = new Map();
  for (const entry of catalogue.marcadores) {
    if (!/^[a-f0-9]{64}$/.test(entry.sha256) || hashes.has(entry.sha256) || keys.has(entry.clave)) {
      throw new Error('Catálogo ambiguo o inválido');
    }
    hashes.set(entry.sha256, entry); keys.add(entry.clave);
  }
  for (const group of sheet.customMarkerGroups ?? []) {
    for (const marker of group.markers ?? []) {
      if (definitions.has(marker.id)) throw new Error('UUID de marcador duplicado en hoja');
      const path = marker.resource?.startsWith('xap:resources/') ? marker.resource.slice(4) : null;
      const bytes = path && resourceBytes(path);
      const hash = bytes ? digest(bytes) : null;
      definitions.set(marker.id, { native: marker, hash, entry: hashes.get(hash) ?? null });
    }
  }
  return topic => {
    const groups = Object.create(null), unknown = [], diagnostics = [], seen = new Set();
    for (const assignment of topic.markers ?? []) {
      const definition = definitions.get(assignment.markerId);
      const entry = definition?.entry;
      if (!entry) { unknown.push({ assignment, definition: definition ?? null }); continue; }
      if (seen.has(entry.clave)) { diagnostics.push('Marcador semántico duplicado: ' + entry.clave); continue; }
      seen.add(entry.clave);
      (groups[entry.grupo] ??= []).push(entry.nombre);
    }
    const types = groups.Estructura ?? [], levels = groups.Niveles ?? [];
    const explicit = levels.map(name => /^N([1-9]\d*)$/.exec(name)).map(m => m ? Number(m[1]) : null);
    const typed = types.length === 1 ? editorial.get(types[0]) ?? null : null;
    if (types.length > 1 || levels.length > 1 || explicit.some(n => n === null)) diagnostics.push('Conflicto estructural o de nivel');
    const level = levels.length === 1 ? explicit[0] : typed;
    if (typed !== null && level !== typed) diagnostics.push('Nivel explícito incompatible con tipo editorial');
    if ((groups.Representación ?? []).length > 1) diagnostics.push('Representaciones incompatibles');
    return { level, type: types.length === 1 ? types[0] : null, groups, unknown, diagnostics, createsDocument: diagnostics.length === 0 && level !== null && !types.some(t => ['Contenido', 'Pregunta'].includes(t)) };
  };
}

/** Reconstruct source metadata using topic identity notes and actual tree order. */
export function readDirectory(sheet, classify) {
  const seenDocuments = new Set(), seenAppearances = new Set(), seenNative = new Set();
  let envelope;
  const walk = (n, parent, depth) => {
    const note = n.notes?.plain?.content;
    if (typeof note !== 'string' || !note.startsWith('AstroXmind · identidad de origen (no modificar)\n')) throw new Error('Nota de identidad ausente');
    const identity = JSON.parse(note.slice(note.indexOf('\n') + 1));
    const row = identity.struct02;
    if (!row || row.documentoId !== identity.documentId || row.aparicionId !== identity.appearanceId || row.aparicionId !== 'appearance-' + n.id || row.padreAparicionId !== parent || row.nivel !== depth || row.codigo !== identity.originalCode) throw new Error('Identidad o jerarquía incoherente');
    if (seenDocuments.has(row.documentoId) || seenAppearances.has(row.aparicionId) || seenNative.has(n.id)) throw new Error('Identidad duplicada');
    seenDocuments.add(row.documentoId); seenAppearances.add(row.aparicionId); seenNative.add(n.id);
    const c = classify(n);
    if (!c.createsDocument || c.level !== row.nivel || c.unknown.length || c.type !== ({contexto:'Convocatoria', block:'Bloque', topic:'Tema', section:'Apartado'})[row.tipo]) throw new Error('Clasificación documental incoherente');
    if (depth === 1) envelope = identity.struct02Envelope;
    const children = n.children?.attached ?? [];
    if (identity.struct02DisplayTitle !== n.title || JSON.stringify(identity.struct02ChildIds) !== JSON.stringify(children.map(child=>child.id))) throw new Error('Cambios editoriales requieren conciliación explícita');
    if (Object.entries(n.children ?? {}).some(([k,v]) => k !== 'attached' && Array.isArray(v) && v.length)) throw new Error('Ramas no editoriales en directorio');
    return { ...row, hijos: children.map(child => walk(child, row.aparicionId, depth+1)) };
  };
  const raiz = walk(sheet.rootTopic, null, 1);
  if (!envelope || !envelope.verificacion || envelope.verificacion.documentos !== seenDocuments.size) throw new Error('Verificación de origen incoherente');
  return {...envelope, raiz};
}

/** Enrich an existing verified directory without replacing topics or their display titles. */
export function prepareDirectory(sheet, source, catalogue, resourceBytes, addResource, markerId, groupId) {
  const output = structuredClone(sheet);
  const groups = output.customMarkerGroups ??= [];
  const existing = new Map(), usedIds = new Set();
  for (const group of groups) for (const marker of group.markers ?? []) {
    const bytes = resourceBytes(marker.resource.slice(4));
    if (!bytes) throw new Error('Recurso de marcador ausente');
    const hash = digest(bytes);
    if (existing.has(hash) || usedIds.has(marker.id)) throw new Error('Definición ambigua');
    existing.set(hash, marker.id); usedIds.add(marker.id);
  }
  const additions = new Map(), keyToId = new Map();
  for (const entry of catalogue.marcadores) {
    let id = existing.get(entry.sha256);
    if (!id) {
      id = markerId(entry);
      if (usedIds.has(id)) throw new Error('Colisión UUID');
      usedIds.add(id);
      const path = `resources/${entry.sha256}.png`;
      const bytes = addResource(entry, path);
      if (digest(bytes) !== entry.sha256) throw new Error('Hash de catálogo incorrecto');
      if (!additions.has(entry.grupo)) additions.set(entry.grupo, []);
      additions.get(entry.grupo).push({id, name:entry.nombre, resource:'xap:'+path});
    }
    keyToId.set(entry.clave,id);
  }
  for (const [name, markers] of additions) groups.push({id:groupId(name),markers});
  const {raiz, ...envelope} = source;
  const visit = (n, row, depth) => {
    const note = n.notes.plain.content;
    const prefix = 'AstroXmind · identidad de origen (no modificar)\n';
    if (!note.startsWith(prefix)) throw new Error('Nota inesperada');
    const id = JSON.parse(note.slice(prefix.length));
    if (id.appearanceId !== row.aparicionId || id.documentId !== row.documentoId || id.originalCode !== row.codigo || n.id !== row.aparicionId.replace(/^appearance-/, '') || depth !== row.nivel) throw new Error('Fuente y mapa no coinciden');
    const {hijos, ...metadata} = row;
    const children = n.children?.attached ?? [];
    if (children.length !== hijos.length) throw new Error('Número de hijos distinto');
    const marker = keyToId.get(`nivel.N${depth}`);
    if (!marker) throw new Error('Nivel no disponible');
    n.markers ??= [];
    if (!n.markers.some(m => m.markerId === marker)) n.markers.push({markerId:marker});
    id.struct02 = metadata;
    id.struct02DisplayTitle = n.title;
    id.struct02ChildIds = children.map(child=>child.id);
    if (depth === 1) id.struct02Envelope = envelope;
    n.notes.plain.content = prefix + JSON.stringify(id);
    children.forEach((child,i)=>visit(child,hijos[i],depth+1));
  };
  visit(output.rootTopic,raiz,1);
  return output;
}
