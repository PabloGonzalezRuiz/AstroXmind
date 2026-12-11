import { parse } from 'node-html-parser';
import catalog from '../catalog/components.json' with { type: 'json' };

const contract = catalog.components['tree-table'];
const componentProperties = contract.properties.component;
const nodeProperties = contract.properties.node;
const nodePropertyNames = Object.keys(nodeProperties);
const reservedAssignment = new RegExp(`(?:^|[;,])\\s*(?:${nodePropertyNames.join('|')})\\s*=`);
const cssClassPattern = new RegExp(nodeProperties.class.constraints.pattern);
const levelClassPattern = new RegExp(componentProperties.levelClasses.constraints.entryPattern);
const referencePattern = new RegExp(nodeProperties.id.constraints.pattern);
const startPattern = new RegExp(nodeProperties.start.constraints.pattern);

/** Ordinary authoring requires a separator. A bound XMind ID is an explicit,
 * unambiguous transport marker, so accept its final annotation even when the
 * author accidentally removes the preceding space. Never infer an ID. */
export function matchTreeTableAnnotation(label: string): RegExpMatchArray | null {
  const normal=label.match(/(?:^|\s)\[([^<>\[\]]+)\](\s*)$/);
  if(normal)return normal;
  const attached=label.match(/\[([^<>\[\]\r\n]+)\](\s*)$/);
  return attached&&/(?:^|[;,])\s*id\s*=\s*ref-xm-[a-z0-9-]+(?:\s*[,;]|\s*$)/.test(attached[1])?attached:null;
}

type HtmlNode = {
  tagName?: string;
  childNodes?: unknown[];
  rawText?: string;
  text?: string;
  getAttribute?: (name: string) => string | undefined;
};
type NodeRole = 'content' | 'descriptor' | 'heading';
type ReadableMode = 'auto' | 'true' | 'false';
type Numbering = { format?: string; tiered?: boolean; start?: number };
type NumberingOrigin = 'original' | 'editorial';
type FoldMode = 'auto' | 'branch' | 'numbered';
type TreeNode = { foldMode?: FoldMode; enumerated?: boolean; role?: NodeRole; readable?: ReadableMode; effectiveReadable?: boolean; referenceId?: string; labelHtml: string; originalLabelHtml?: string; enumerationDiagnostic?: string; numberingOrigin?: NumberingOrigin; children: TreeNode[]; numbering?: Numbering; numberLabel?: string; collapsible?: boolean; folded?: boolean; key?: string; parent?: string; nodeClass?: string; resolvedClass?: string };
type TableCell = { foldMode: 'branch' | 'numbered'; enumerated: boolean; hiddenCount: number; profile: 'classic' | 'study'; descriptorCase: 'original' | 'uppercase'; enumerationCase: 'original' | 'capitalize'; floating: boolean; numberingLayout: 'inline' | 'separate'; role: NodeRole; readable: boolean; referenceId?: string; labelHtml: string; originalLabelHtml?: string; enumerationDiagnostic?: string; numberingOrigin: NumberingOrigin; level: number; numberLabel?: string; rowspan?: number; colspan?: number; key: string; parent: string; collapsible: boolean; folded: boolean; resolvedClass?: string };
type NumberingMode = 'none' | 'siblings' | 'path';
export interface Props { foldMode?: FoldMode; profile?: 'classic' | 'study'; descriptorCase?: 'auto' | 'original' | 'uppercase'; enumerationCase?: 'auto' | 'original' | 'capitalize'; floating?: 'auto' | 'true' | 'false'; numberingLayout?: 'inline' | 'separate'; numbering?: NumberingMode; collapsible?: boolean | 'true' | 'false'; folded?: boolean | 'true' | 'false'; levelClasses?: string }
export type PropertyOrigin = { kind: 'node' | 'component' | 'level' | 'default' | 'counter'; key?: string; level?: number };
export type NodeProperty = { value: string | boolean | number | null; origin: PropertyOrigin; explicit: boolean; effective: boolean; fallback?: { value: NodeProperty['value']; origin: PropertyOrigin } };
export type NodeInspection = { key: string; parent: string; level: number; label: string; hasChildren: boolean; properties: Record<string, NodeProperty> };

function formatCounter(value: number, format: string): string {
  if (!Number.isSafeInteger(value) || value < 1) throw Error('TREE_NUMBER_RANGE: contador fuera de rango.');
  if (format === 'arabic') return String(value);
  if (format === 'alpha-upper' || format === 'alpha-lower') {
    let label = ''; for (let n = value; n > 0; n = Math.floor((n - 1) / 26)) label = String.fromCharCode(65 + (n - 1) % 26) + label;
    return format === 'alpha-lower' ? label.toLowerCase() : label;
  }
  if (format === 'roman-upper' || format === 'roman-lower') {
    if (value > 3999) throw Error('TREE_NUMBER_RANGE: numeración romana limitada a 3999.');
    let n = value, label = ''; for (const [amount, glyph] of [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']] as const) while(n >= amount){label += glyph;n -= amount;}
    return format === 'roman-lower' ? label.toLowerCase() : label;
  }
  throw Error('TREE_NUMBER_FORMAT_INVALID: formato de numeración no admitido.');
}

export function buildTreeTableRows(htmlSlot: string, props: Props = {}, inspection?: Map<string, NodeInspection>): TableCell[][] {
  const foldMode = props.foldMode ?? 'auto';
  if (!componentProperties.foldMode.values.includes(foldMode)) throw new Error('TreeTable: foldMode debe ser auto, branch o numbered.');
  const profile = props.profile ?? 'classic';
  const descriptorCase = props.descriptorCase ?? 'auto';
  const enumerationCase = props.enumerationCase ?? 'auto';
  const floating = props.floating ?? 'auto';
  for (const [name,value,values] of [
    ['profile',profile,componentProperties.profile.values],
    ['descriptorCase',descriptorCase,componentProperties.descriptorCase.values],
    ['enumerationCase',enumerationCase,componentProperties.enumerationCase.values],
    ['floating',floating,componentProperties.floating.values],
  ] as const) {
    if (!values.includes(value)) throw new Error('TreeTable: valor no válido para '+name+'.');
  }
  const study = profile === 'study';
  const numberingLayout = props.numberingLayout ?? (study ? 'separate' : 'inline');
  if (!componentProperties.numberingLayout.values.includes(numberingLayout)) throw new Error('TreeTable: numberingLayout debe ser inline o separate.');
  const { numbering = componentProperties.numbering.default, collapsible = componentProperties.collapsible.default, folded = componentProperties.folded.default, levelClasses = componentProperties.levelClasses.default } = props;
  if (![true, false, 'true', 'false'].includes(collapsible)) {
    throw new Error('TreeTable: collapsible debe ser true o false.');
  }
  if (![true, false, 'true', 'false'].includes(folded)) {
    throw new Error('TreeTable: folded debe ser true o false.');
  }
  const defaultFolded = folded === true || folded === 'true';
  const defaultCollapsible = collapsible === true || collapsible === 'true';
  if (!componentProperties.numbering.values.includes(numbering)) {
    throw new Error('TreeTable: numbering debe ser none, siblings o path.');
  }

  // Class names remain CSS tokens, not executable style expressions.
  function validateClass(value: string): string {
    if (value !== nodeProperties.class.constraints.resetValue && !cssClassPattern.test(value)) {
      throw new Error('TreeTable: class debe ser un nombre CSS (letras, números, guion o guion bajo) o none.');
    }
    return value;
  }
  function parseLevelClasses(value: string): Map<number, string> {
    if (typeof value !== 'string') throw new Error('TreeTable: levelClasses debe ser una cadena nivel:Clase separada por punto y coma.');
    const levels = new Map<number, string>();
    if (!value.trim()) return levels;
    for (const entry of value.split(/[;,]/)) {
      const match = entry.trim().match(levelClassPattern);
      if (!match || !Number.isSafeInteger(Number(match[1]))) throw new Error('TreeTable: levelClasses debe contener niveles enteros desde 0 y nombres CSS válidos.');
      const level = Number(match[1]);
      if (levels.has(level)) throw new Error(`TreeTable: nivel duplicado en levelClasses: ${level}.`);
      levels.set(level, validateClass(match[2]));
    }
    return levels;
  }
  const configuredClasses = parseLevelClasses(levelClasses);

  function isElement(node: unknown): node is HtmlNode & { tagName: string } {
    return typeof node === 'object' && node !== null
      && typeof (node as HtmlNode).tagName === 'string';
  }
  const listTags = new Set(['UL', 'OL']);
  const inlineTags = new Set(['b', 'strong', 'i', 'em', 'code', 'kbd', 'samp', 'sub', 'sup', 'del', 'ins', 'span', 'br']);

  function escapeAttribute(value: string): string {
    return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
      .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  }
  function safeHref(value: string): boolean {
    const href = value.trim();
    return /^(https?:|mailto:|#)/i.test(href)
      || href.startsWith('/') || href.startsWith('./') || href.startsWith('../');
  }

  function renderInline(node: unknown): string {
    if (!isElement(node)) {
      const textNode = node as { rawText?: string; text?: string } | null;
      if (!textNode) return '';
      return textNode.rawText ?? escapeAttribute(textNode.text ?? '');
    }
    const tag = node.tagName.toLowerCase();
    if (listTags.has(node.tagName)) return '';
    const content = (node.childNodes ?? []).map(renderInline).join('');
    if (tag === 'a') {
      const href = node.getAttribute?.('href') ?? '';
      const reference = node.getAttribute?.('data-doc-reference');
      return safeHref(href) ? `<a href="${escapeAttribute(href)}"${reference ? ` data-doc-reference="${escapeAttribute(reference)}"` : ''}>${content}</a>` : content;
    }
    if (!inlineTags.has(tag)) return content;
    if (tag === 'br') return '<br />';
    return `<${tag}>${content}</${tag}>`;
  }

  function extractAttributes(labelHtml: string): { foldMode?: FoldMode; role?: NodeRole; readable?: ReadableMode; referenceId?: string; labelHtml: string; numbering?: Numbering; numberingOrigin?: NumberingOrigin; collapsible?: boolean; folded?: boolean; nodeClass?: string } {
    // Only a trailing, plain-text annotation is metadata; inline code stays literal.
    const match = matchTreeTableAnnotation(labelHtml);
    if (!match) {
      const unclosed = labelHtml.match(/(?:^|\s)\[([^<>\[\]]*)$/);
      if (unclosed && reservedAssignment.test(unclosed[1])) {
        throw new Error('TreeTable: falta cerrar la anotación con ].');
      }
      return { labelHtml };
    }
    if (!reservedAssignment.test(match[1])) return { labelHtml };
    const options: Record<string, string> = {};
    for (const entry of match[1].split(/[;,]/)) {
      const option = entry.trim().match(/^([A-Za-z][\w-]*)\s*=\s*([^\s]+)$/);
      if (!option) throw new Error(`TreeTable: opción mal formada «${entry.trim()}». Usa nombre=valor.`);
      const key = option[1];
      if (!nodePropertyNames.includes(key)) {
        throw new Error(`TreeTable: propiedad desconocida «${key}».`);
      }
      if (Object.hasOwn(options, key)) throw new Error(`TreeTable: propiedad duplicada «${key}».`);
      options[option[1]] = option[2];
    }
    for (const name of ['tiered', 'collapsible', 'folded']) {
      if (options[name] !== undefined && !['true', 'false'].includes(options[name])) {
        throw new Error(`TreeTable: ${name} debe ser true o false.`);
      }
    }
    if (options.numbering !== undefined && !nodeProperties.numbering.values.includes(options.numbering)) throw new Error('TREE_NUMBER_FORMAT_INVALID: formato de numeración no admitido.');
    if (options.role !== undefined && !nodeProperties.role.values.includes(options.role)) throw new Error('TreeTable: role debe ser content, descriptor o heading.');
    if (options.readable !== undefined && !nodeProperties.readable.values.includes(options.readable)) throw new Error('TreeTable: readable debe ser auto, true o false.');
    if (options.numberingOrigin !== undefined && !nodeProperties.numberingOrigin.values.includes(options.numberingOrigin)) throw new Error('TreeTable: numberingOrigin debe ser original o editorial.');
    if (options.foldMode !== undefined && !nodeProperties.foldMode.values.includes(options.foldMode)) throw new Error('TreeTable: foldMode no válido.');
    const start = options.start === undefined ? undefined : Number(options.start);
    if (start !== undefined && (!startPattern.test(options.start) || !Number.isSafeInteger(start) || start < nodeProperties.start.constraints.minimum || start > nodeProperties.start.constraints.maximum)) {
      throw new Error('TreeTable: start de numeración debe ser un entero mayor que cero.');
    }
    if (options.id !== undefined && !referencePattern.test(options.id)) {
      throw new Error('TreeTable: id debe tener formato ref-nombre, con letras minúsculas, números y guiones.');
    }
    return {
      foldMode: options.foldMode as FoldMode | undefined,
      role: options.role as NodeRole | undefined,
      readable: options.readable as ReadableMode | undefined,
      numberingOrigin: options.numberingOrigin as NumberingOrigin | undefined,
      referenceId: options.id,
      labelHtml: labelHtml.slice(0, match.index).trimEnd(),
      numbering: options.numbering !== undefined || options.tiered !== undefined || start !== undefined
        ? { format: options.numbering, tiered: options.tiered === undefined ? undefined : options.tiered === 'true', start }
        : undefined,
      collapsible: options.collapsible === undefined ? undefined : options.collapsible === 'true',
      folded: options.folded === undefined ? undefined : options.folded === 'true',
      nodeClass: options.class === undefined ? undefined : validateClass(options.class),
    };
  }

  function parseList(list: HtmlNode): TreeNode[] {
    const items = (list.childNodes ?? []).filter(
      (node): node is HtmlNode & { tagName: string } => isElement(node) && node.tagName === 'LI',
    );
    return items.map((li) => {
      const nestedLists = (li.childNodes ?? []).filter(
        (node): node is HtmlNode & { tagName: string } => isElement(node) && listTags.has(node.tagName),
      );
      const rawLabel = (li.childNodes ?? [])
        .filter((node) => !(isElement(node) && listTags.has(node.tagName)))
        .map(renderInline).join('').trim();
      let attributes;
      try {
        attributes = extractAttributes(rawLabel);
        if (!attributes.labelHtml) throw new Error('TreeTable: cada elemento debe tener contenido.');
      } catch (error) {
        const context = parse(rawLabel).text.trim().replace(/\s+/g, ' ').slice(0, 100);
        const message = error instanceof Error ? error.message : String(error);
        throw new Error(`${message} Nodo: «${context || '(sin texto)'}».`, { cause: error });
      }
      const { labelHtml, role, readable, numberingOrigin, foldMode: nodeFoldMode, numbering: parsedNumbering, collapsible: nodeCollapsible, folded: nodeFolded, nodeClass, referenceId } = attributes;
      const children = nestedLists.flatMap(parseList);
      return { role, readable, numberingOrigin, foldMode: nodeFoldMode, referenceId, labelHtml, children, numbering: parsedNumbering, numberLabel: undefined, collapsible: nodeCollapsible, folded: nodeFolded, nodeClass };
    });
  }


  const parsedSlot = parse(htmlSlot) as unknown as HtmlNode;
  const rootLists = (parsedSlot.childNodes ?? []).filter(
    (node): node is HtmlNode & { tagName: string } => isElement(node) && listTags.has(node.tagName),
  );
  if (rootLists.length !== 1) {
    throw new Error('TreeTable: el slot MDX debe contener exactamente una lista jerárquica.');
  }
  const tree = parseList(rootLists[0]);
  if (!tree.length) throw new Error('TreeTable: la lista debe contener al menos un nodo.');
  let nextKey = 0;
  const referenceIds = new Set<string>();
  const defaultValue = (value: NodeProperty['value'], kind: PropertyOrigin['kind'] = 'default'): NodeProperty => ({ value, origin: { kind }, explicit: false, effective: true });
  const defaults = {
    foldMode: defaultValue(foldMode, Object.hasOwn(props,'foldMode') ? 'component' : 'default'),
    numbering: defaultValue(nodeProperties.numbering.default), tiered: defaultValue(nodeProperties.tiered.default),
    collapsible: defaultValue(defaultCollapsible, Object.hasOwn(props, 'collapsible') ? 'component' : 'default'),
    folded: defaultValue(defaultFolded, Object.hasOwn(props, 'folded') ? 'component' : 'default'), class: defaultValue(null),
  };
  function resolveNodes(nodes: TreeNode[], inherited: Record<string, NodeProperty>, parent = '', level = 0, parentPath: string[] = []): void {
    let current = 0;
    for (const node of nodes) {
      if (node.referenceId) {
        if (referenceIds.has(node.referenceId)) throw new Error(`TreeTable: id duplicado ${node.referenceId}.`);
        referenceIds.add(node.referenceId);
      }
      node.key = String(nextKey++);
      node.parent = parent;
      const resolve = (value: NodeProperty['value'] | undefined, prior: NodeProperty): NodeProperty => ({
        value: value === undefined ? prior.value : value, origin: value === undefined ? prior.origin : { kind: 'node', key: node.key },
        explicit: value !== undefined, effective: true, fallback: { value: prior.value, origin: prior.origin },
      });
      const properties: Record<string, NodeProperty> = {
        numbering: resolve(node.numbering?.format, inherited.numbering),
        tiered: resolve(node.numbering?.tiered, inherited.tiered),
        collapsible: resolve(node.collapsible, inherited.collapsible), folded: resolve(node.folded, inherited.folded),
        class: resolve(node.nodeClass, configuredClasses.has(level) ? { ...defaultValue(configuredClasses.get(level)!, 'level'), origin: { kind: 'level', level } } : inherited.class),
        id: resolve(node.referenceId, defaultValue(null)),
        foldMode: resolve(node.foldMode,inherited.foldMode),
        role: resolve(node.role, defaultValue('content')),
        readable: resolve(node.readable, defaultValue('auto')),
        numberingOrigin: resolve(node.numberingOrigin, defaultValue('editorial')),
      };
      node.role = properties.role.value as NodeRole;
      node.effectiveReadable = properties.readable.value === 'auto' ? node.role !== 'descriptor' : properties.readable.value === 'true';
      const original = properties.numberingOrigin.value === 'original';
      // A marked native counter is explicit. Legacy original literal prefixes remain independent.
      const nativeOriginal = original && node.numbering?.format !== undefined && node.numbering.format !== 'none';
      if (nativeOriginal && /^(?:\d+\.[ªº]|\d+(?:\.\d+)*[.)]|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][.)]|[IVXLCDMivxlcdm]+[.)]|[•◦▪‣–—])(?:\s|&nbsp;)+(?=\S)/u.test(node.labelHtml)) throw new Error('TreeTable: enumeración original incompatible con prefijo literal y contador explícito.');
      if (original && !nativeOriginal && (node.numbering?.start !== undefined || node.numbering?.tiered !== undefined)) throw new Error('TreeTable: enumeración original incompatible con contador automático explícito.');
      const enabled = (!original || nativeOriginal) && properties.numbering.value !== 'none';
      node.enumerated = false;
      if (original && !nativeOriginal) {
        // Only explicit provenance enables splitting; never guess from an unmarked title.
        // Keep the entire original HTML for lossless reading, including inline content.
        const prefix = /^((?:\d+\.[ªº]|\d+(?:\.\d+)*[.)]|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ][.)]|[IVXLCDMivxlcdm]+[.)]|[•◦▪‣–—]))(?:\s|&nbsp;)+(?=\S)/u.exec(node.labelHtml);
        if (prefix) {
          node.originalLabelHtml = node.labelHtml;
          node.numberLabel = prefix[1];
          node.labelHtml = node.labelHtml.slice(prefix[0].length);
          // Original numbers remain readable and participate in numbered folding.
        } else if (node.children.length && /^(?:\d+\.[ªº]|\d+(?:\.\d+)*[.)]|[A-Za-z][.)]|[IVXLCDMivxlcdm]+[.)])$/u.test(node.labelHtml)) {
          node.originalLabelHtml = node.labelHtml;
          node.numberLabel = node.labelHtml;
          node.labelHtml = '';
        } else node.enumerationDiagnostic = 'original-prefix-ambiguous';
      }
      node.foldMode = properties.foldMode.value === 'auto' ? (study ? 'numbered' : 'branch') : properties.foldMode.value as FoldMode;
      if (!enabled && (node.numbering?.start !== undefined || node.numbering?.tiered !== undefined)) throw new Error('TreeTable: start y tiered requieren numeración activa, propia o heredada.');
      let nextPath: string[] = [];
      properties.start = resolve(node.numbering?.start, defaultValue(enabled ? current + 1 : null, 'counter'));
      if (enabled) {
        current = Number(properties.start.value);
        const formatted = formatCounter(current, String(properties.numbering.value));
        nextPath = [...parentPath, formatted];
        node.numberLabel = numbering === 'path' && properties.tiered.value ? `${nextPath.join('.')}.` : `${formatted}.`;
        if (nativeOriginal) node.originalLabelHtml = `${node.numberLabel} ${node.labelHtml}`;
      }
      node.enumerated = numberingLayout === 'separate' && Boolean(node.numberLabel) && (original || numbering !== 'none');
      node.collapsible = Boolean(properties.collapsible.value);
      node.folded = Boolean(properties.folded.value);
      node.resolvedClass = properties.class.value === null ? undefined : String(properties.class.value);
      properties.numbering.effective = numbering !== 'none' && enabled;
      properties.tiered.effective = enabled && numbering === 'path';
      properties.start.effective = enabled;
      properties.collapsible.effective = node.children.length > 0;
      properties.folded.effective = node.collapsible && node.children.length > 0;
      resolveNodes(node.children, properties, node.key, level + 1, nextPath);
      const canFold = node.foldMode === 'numbered' ? node.children.some(child=>child.enumerated) : node.children.length > 0;
      properties.collapsible.effective = canFold;
      properties.folded.effective = Boolean(node.collapsible && canFold);
      inspection?.set(node.key, { key: node.key, parent, level, label: parse(node.originalLabelHtml ?? node.labelHtml).text, hasChildren: node.children.length > 0, properties });
    }
  }
  resolveNodes(tree, defaults);

  const spans = new Map<TreeNode, number>();
  let depth = 0;
  function measure(node: TreeNode, level: number): number {
    depth = Math.max(depth, level + 1);
    const span = node.children.reduce((sum, child) => sum + measure(child, level + 1), 0) || 1;
    spans.set(node, span);
    return span;
  }
  const rowCount = tree.reduce((total, node) => total + measure(node, 0), 0);
  const rows: TableCell[][] = Array.from({ length: rowCount }, () => []);

  function place(node: TreeNode, level: number, firstRow: number): void {
    const span = spans.get(node)!;
    const isLeaf = node.children.length === 0;
    const colspan = isLeaf ? Math.max(1, depth - level) : undefined;
    const hiddenCount = node.foldMode === 'numbered' ? node.children.filter(child=>child.enumerated).length : node.children.length;
    rows[firstRow].push({
      foldMode: node.foldMode === 'numbered' ? 'numbered' : 'branch', enumerated: Boolean(node.enumerated), hiddenCount,
      profile, descriptorCase: descriptorCase === 'auto' ? (study ? 'uppercase' : 'original') : descriptorCase,
      enumerationCase: enumerationCase === 'auto' ? (study ? 'capitalize' : 'original') : enumerationCase,
      floating: floating === 'auto' ? study : floating === 'true',
      numberingLayout, role: node.role!, readable: node.effectiveReadable!,
      numberingOrigin: node.numberingOrigin ?? 'editorial', originalLabelHtml: node.originalLabelHtml, enumerationDiagnostic: node.enumerationDiagnostic,
      labelHtml: node.labelHtml, referenceId: node.referenceId,
      key: node.key!, parent: node.parent!, collapsible: Boolean(node.collapsible && hiddenCount),
      folded: Boolean(node.folded && node.collapsible && hiddenCount),
      level, resolvedClass: node.resolvedClass,
      numberLabel: numbering === 'none' && node.numberingOrigin !== 'original' ? undefined : node.numberLabel,
      rowspan: span > 1 ? span : undefined,
      colspan: colspan && colspan > 1 ? colspan : undefined,
    });
    let childRow = firstRow;
    for (const child of node.children) {
      place(child, level + 1, childRow);
      childRow += spans.get(child)!;
    }
  }
  let firstRow = 0;
  for (const node of tree) {
    place(node, 0, firstRow);
    firstRow += spans.get(node)!;
  }
  return rows;
}

const escapeAttr = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/** Presentation only: keep semantic labels unchanged; preserve all tags and attributes.
 * A nonbreaking space after Spanish function words keeps them with the next
 * word; before coordinating conjunctions keeps them with the preceding word.
 * Inline markup boundaries are deliberately not crossed.
 */
function studyLabelHtml(html: string): string {
  return html.split(/(<[^>]+>)/g).map(part => part.startsWith('<') ? part : part.replace(/\s+/g,' ').replace(/\s+(y|e|o|u)(?=\s)/gi,'&nbsp;$1').replace(/\b(de|desde|para|por|del|al|en|con|sin|a)\s+(?=\S)/gi,'$1&nbsp;')).join('');
}

/** Shared HTML contract for Astro SSR and the live editor. Labels come from renderInline. */
export function renderTreeTableHtml(rows: TableCell[][], idPrefix = ''): string {
  const appearance = rows[0]?.[0];
  const separate = rows.flat().some(cell => cell.numberingLayout === 'separate');
  const numberedLevels = new Set(rows.flat().filter(cell => separate && cell.numberLabel && cell.labelHtml).map(cell => cell.level));
  const widthAt = (level: number) => numberedLevels.has(level) ? 2 : 1;
  // A single, unnumbered, explicitly designated root heading becomes a full-width row.
  const roots = rows.flat().filter(cell => cell.parent === '');
  const header = separate && roots.length === 1 && roots[0].role === 'heading' && !roots[0].numberLabel && rows.flat().some(cell => cell.parent === roots[0].key) ? roots[0] : undefined;
  const depth = rows.flat().reduce((max,cell)=>Math.max(max,cell.level+1),0);
  const headerWidth = Array.from({length:Math.max(1,depth-1)},(_,i)=>widthAt(i+1)).reduce((sum,w)=>sum+w,0);
  // Numbered block perimeter follows the logical grid, not individual text fragments.
  const positions = new Map(rows.flatMap((row,index)=>row.map(cell=>[cell.key,{cell,index}] as const)));
  const perimeter = (cell: TableCell): string => {
    const pos = positions.get(cell.key)!;
    const edges = new Set<string>();
    const end = pos.index + (cell.rowspan ?? 1);
    let ancestor: TableCell | undefined = cell;
    while (ancestor) {
      const group = positions.get(ancestor.key)!;
      if (ancestor.numberLabel) {
        const numberOnly = separate && !ancestor.labelHtml && ancestor.numberingOrigin === 'original';
        if (cell === ancestor && numberOnly) {
          for (const edge of ['top','right','bottom','left']) edges.add(edge);
        } else {
          if (pos.index === group.index) edges.add('top');
          if (end === group.index + (ancestor.rowspan ?? 1)) edges.add('bottom');
          if (cell.level === ancestor.level + Number(numberOnly)) edges.add('left');
          if (cell.level + (cell.colspan ?? 1) >= depth) edges.add('right');
        }
      }
      ancestor = positions.get(ancestor.parent)?.cell;
    }
    const root = rows[0]?.[0];
    if (root?.role === 'heading' && pos.index === 0) {
      edges.add('top');
      edges.add('bottom');
      if (cell === root) edges.add('left');
      if (cell.level + (cell.colspan ?? 1) >= depth || cell === header) edges.add('right');
    }
    return [...edges].map(edge=>'border-'+edge+':2px solid #000').join(';');
  };
  const renderCell = (cell: TableCell) => {
    const semantic = cell.resolvedClass && cell.resolvedClass !== 'none' ? cell.resolvedClass : '';
    const numberOnly = separate && Boolean(cell.numberLabel) && !cell.labelHtml && cell.numberingOrigin === 'original';
    const hasNumberCell = separate && Boolean(cell.numberLabel) && !numberOnly;
    const colspan = cell === header ? headerWidth : separate ? Array.from({length: cell.colspan ?? 1}, (_,i) => widthAt(cell.level+i)).reduce((sum,w)=>sum+w,0) - Number(hasNumberCell) : cell.colspan ?? 1;
    const original = cell.numberingOrigin === 'original';
    const numberCell = hasNumberCell ? `<td style="border:2px solid #000" class="tree-number-cell nivel-${cell.level}${original && semantic ? ' ' + escapeAttr(semantic) : ''}" data-tree-number-for="${cell.key}" data-tree-number-origin="${cell.numberingOrigin}"${original && semantic ? ` data-tree-class="${escapeAttr(semantic)}"` : ''}${cell.rowspan ? ` rowspan="${cell.rowspan}"` : ''}${original ? '' : ' aria-hidden="true"'}><span class="tree-number${cell.floating ? ' tree-sticky' : ''}">${escapeAttr(cell.numberLabel!)}</span></td>` : '';
    const contentParent = !numberOnly && cell.role !== 'heading' && rows.some(row=>row.some(child=>child.parent===cell.key));
    const borders = perimeter(cell);
    const style = [numberOnly || cell.role === 'heading' ? '' : `text-align:${contentParent ? 'right' : 'left'};vertical-align:top`,borders].filter(Boolean).join(';');
    const attrs = [
      style && `style="${style}"`,
      cell.referenceId && `id="${escapeAttr(idPrefix + cell.referenceId)}"`,
      cell.folded && 'data-tree-folded="true"',
      semantic && `data-tree-class="${escapeAttr(semantic)}"`,
      `data-tree-role="${cell.role}"`, `data-tree-readable="${cell.readable}"`,
      original && 'data-tree-number-origin="original"',
      cell.enumerationDiagnostic && `data-tree-enumeration-diagnostic="${cell.enumerationDiagnostic}"`,
      cell.enumerated && 'data-tree-enumerated="true"',
      cell.collapsible && `data-tree-fold-mode="${cell.foldMode}"`,
      cell.collapsible && `data-tree-hidden-count="${cell.hiddenCount}"`,
      `data-tree-key="${cell.key}"`, `data-tree-parent="${cell.parent}"`, `data-tree-level="${cell.level}"`,
      cell === header && 'data-tree-header="true"', cell !== header && cell.rowspan && `rowspan="${cell.rowspan}"`, colspan > 1 && `colspan="${colspan}"`,
      numberOnly && `data-tree-number-for="${cell.key}"`,
      `class="${numberOnly ? 'tree-number-cell ' : ''}nivel-${cell.level}${semantic ? ' ' + escapeAttr(semantic) : ''}"`,
    ].filter(Boolean).join(' ');
    const enhanced = cell.profile === 'study' || cell.floating || cell.descriptorCase === 'uppercase' || cell.enumerationCase === 'capitalize';
    const label = cell.profile === 'study' ? studyLabelHtml(cell.labelHtml) : cell.labelHtml;
    const labelClass = ['tree-label',cell.role === 'descriptor' && cell.descriptorCase === 'uppercase' ? 'tree-uppercase' : '',cell.role !== 'descriptor' && cell.numberLabel && cell.enumerationCase === 'capitalize' ? 'tree-capitalize' : ''].filter(Boolean).join(' ');
    const content = enhanced ? `<span class="${labelClass}">${label}</span>` : label;
    const button = cell.collapsible ? '<button class="tree-toggle" type="button" aria-expanded="true" aria-label="Plegar rama" hidden><span aria-hidden="true">−</span></button>' : '';
    const prefix = cell.numberLabel && !hasNumberCell ? `<span class="tree-number" data-tree-number-origin="${cell.numberingOrigin}"${original ? '' : ' aria-hidden="true"'}>${escapeAttr(cell.numberLabel)}</span> ` : '';
    const inner = cell.profile === 'study' ? `${prefix}${content}${button}${cell.collapsible ? '<span class="tree-fold-summary" aria-hidden="true" hidden></span>' : ''}` : `${button}${prefix}${content}`;
    return `${numberCell}<td ${attrs}>${enhanced ? `<div class="tree-cell-content${cell.floating && cell !== header && (cell.rowspan ?? 1) > 1 ? ' tree-sticky' : ''}">${inner}</div>` : inner}</td>`;
  };
  const bodyRows = rows.map(row=>row.filter(cell=>cell!==header)).filter(row=>row.length);
  const cells = (header ? `<tr>${renderCell(header)}</tr>` : '') + bodyRows.map(row=>`<tr>${row.map(renderCell).join('')}</tr>`).join('');
  // Semantic title is derived from the source model, not visible DOM cells.
  // Legacy constitutional imports use ArticuloCabecera at level 1 even
  // after their title has been moved to a sibling root at level 0.
  const firstRoot = roots[0];
  const firstText = firstRoot ? parse(firstRoot.originalLabelHtml ?? firstRoot.labelHtml).text.replace(/\s+/g,' ').trim() : '';
  const titleRoot = firstRoot && (firstRoot.role === 'heading' || firstRoot.resolvedClass === 'ArticuloCabecera' || roots.length === 1 || (roots.length > 1 && !rows.flat().some(cell=>cell.parent===firstRoot.key) && /^Art(?:ículo|\.)\s*\d+\b/i.test(firstText))) ? firstRoot : undefined;
  const semanticTitle = titleRoot ? firstText : '';
  const nativeRoot = roots.length === 1 && roots[0].referenceId?.startsWith('ref-xm-') ? roots[0].referenceId : undefined;
  return `<astro-xmind-tree-table${semanticTitle ? ` data-eco-representation-title="${escapeAttr(semanticTitle)}"` : ''}${nativeRoot ? ` data-eco-native-root="${escapeAttr(nativeRoot)}"` : ''}${appearance?.profile === 'study' ? ' data-tree-profile="study"' : ''}${appearance?.floating ? ' data-tree-floating="true"' : ''}${separate ? ' data-numbering-layout="separate"' : ''} data-tree-reading-plan="${escapeAttr(JSON.stringify(treeReadingSegments(rows)))}"><div class="tree-table-frame"><div class="tree-table-scroll" role="region" aria-label="Tabla jerárquica" tabindex="0"><table class="xmind-tree-table" style="border:2px solid #000"><tbody>${cells}</tbody></table></div><div class="tree-actions-layer"><div class="tree-actions"><button class="tree-toggle-all" type="button" aria-label="Plegar todo" title="Plegar todo" hidden><span aria-hidden="true">−</span></button><button class="tree-fullscreen" type="button" aria-label="Ver tabla a pantalla completa" title="Ver tabla a pantalla completa" aria-pressed="false" hidden><svg class="fullscreen-expand" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M8 3h-5v5M16 3h5v5M3 16v5h5M16 21h5v-5" /></svg><svg class="fullscreen-contract" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M3 8h5V3M16 3v5h5M3 16h5v5M16 21v-5h5" /></svg></button></div></div></div></astro-xmind-tree-table>`;
}

/** Proyección de lectura independiente de la geometría y del plegado visual.
 * key es local a la instancia; referenceId es el destino persistente si existe.
 * El lector no debe recuperar texto del DOM renderizado.
 */
export function treeReadingSegments(rows: TableCell[][]) {
  return rows.flat().filter(cell => cell.readable || (cell.numberingOrigin === 'original' && cell.numberLabel)).sort((a,b) => Number(a.key)-Number(b.key)).map(cell => ({ key: cell.key, treeParent: cell.parent, originalEnumeration: cell.numberingOrigin === 'original' && Boolean(cell.numberLabel), referenceId: cell.referenceId, text: parse((cell.readable ? cell.originalLabelHtml ?? cell.labelHtml : cell.numberLabel ?? '').replace(/<br\s*\/?\s*>/gi, ' ')).text.replace(/\s+/g,' ').trim() })).filter(segment => segment.text.length > 0);
}
