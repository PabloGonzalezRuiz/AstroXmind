/** Frases reproducibles a partir del HTML; se preserva el formato de cada nodo. */
export function readingSegments(root, decorate = false) {
  /** @type {{text: string, parts: HTMLElement[]}[]} */
  const segments = [];
  const document = root.ownerDocument;
  const title = document.querySelector('h1#_top');
  const blocks = [...(title ? [title] : []), ...root.querySelectorAll('h2,h3,h4,p,li')];
  let pageBreak = false;
  let previousTag = '';
  for (const block of blocks) {
    if (block.closest('details') || block.querySelector('p,li') || block.closest('[data-reading-ignore]')) continue;
    if (/^Página\s+\d+\s+de\s+\d+$/i.test(block.textContent.trim())) { pageBreak = true; continue; }
    const joinAcrossPage = pageBreak && previousTag === 'P' && block.tagName === 'P' && segments.length > 0 && !/[.!?…][»”"')\]]*$/.test(segments.at(-1).text);
    pageBreak = false;
    previousTag = block.tagName;
    const walker = document.createTreeWalker(block, 4);
    const nodes = [];
    let text = '';
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement?.closest('[aria-hidden="true"],[data-reading-ignore],.sr-only')) continue;
      nodes.push({ node, start: text.length, end: text.length + node.data.length });
      text += node.data;
    }
    const cuts = [0];
    if (!/^H[1234]$/.test(block.tagName)) {
      for (const match of text.matchAll(/[.!?…]+[»”"')\]]*(?=\s|$)/g)) cuts.push(match.index + match[0].length);
    }
    if (cuts.at(-1) !== text.length) cuts.push(text.length);
    const ranges = [];
    for (let i = 1; i < cuts.length; i++) {
      let start = cuts[i - 1], end = cuts[i];
      while (start < end && /\s/.test(text[start])) start++;
      while (end > start && /\s/.test(text[end - 1])) end--;
      if (start === end) continue;
      const join = joinAcrossPage && ranges.length === 0;
      const index = join ? segments.length - 1 : segments.length;
      const phrase = text.slice(start, end).replace(/\s+/g, ' ');
      if (join) segments[index].text += ' ' + phrase;
      else segments.push({ text: phrase, parts: [] });
      ranges.push({ start, end, index });
    }
    if (!decorate) continue;
    for (const { node, start, end } of nodes) {
      const fragment = document.createDocumentFragment();
      let cursor = start;
      for (const range of ranges) {
        const left = Math.max(start, range.start), right = Math.min(end, range.end);
        if (left >= right) continue;
        if (left > cursor) fragment.append(document.createTextNode(text.slice(cursor, left)));
        const span = document.createElement('span');
        span.className = 'reading-fragment';
        span.dataset.readingIndex = String(range.index);
        span.textContent = text.slice(left, right);
        segments[range.index].parts.push(span);
        fragment.append(span);
        cursor = right;
      }
      if (cursor < end) fragment.append(document.createTextNode(text.slice(cursor, end)));
      node.replaceWith(fragment);
    }
  }
  return segments;
}

export function readingIndexAt(cues, time) {
  let low = 0, high = cues.length;
  while (low < high) {
    const mid = (low + high) >>> 1;
    if (cues[mid].start <= time) low = mid + 1;
    else high = mid;
  }
  return Math.max(0, low - 1);
}

/** Texto para síntesis exclusivamente; no altera las marcas ni el documento. */
export function spokenReadingText(text) {
  const digits = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  return text.replace(/^(\d{1,2}(?:\.\d{1,2})*)\.\s+/gm, (_, path) => {
    const number = path.split('.').map(part => digits[Number(part)] ?? part).join(' ');
    return `Punto ${number}. `;
  }).replaceAll('–', ' a ');
}

/** Validate the cue timeline and optionally its exact text projection. */
export function validateReadingCues(cues, segments) {
  if (!Array.isArray(cues) || !cues.length || (segments && cues.length !== segments.length) || !cues.every((cue,i) => cue && typeof cue.text==='string' && (!segments || cue.text===segments[i].text) && Number.isFinite(cue.start) && Number.isFinite(cue.end) && cue.start>=0 && cue.end>cue.start && (i===0 || cue.start>=cues[i-1].end))) throw Error('TTS_CUES_INVALID: Marcas de lectura incompatibles');
  return cues;
}
