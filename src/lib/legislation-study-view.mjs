import { parse } from 'node-html-parser';

/**
 * La elaboración es la vista de estudio principal; el literal legal sigue
 * disponible íntegro y junto a su procedencia. No altera el MD/MDX canónico.
 */
export function legislationStudyView(html) {
  const root = parse(html);
  const nodes = root.childNodes;
  // Starlight envuelve los encabezados de MD, mientras MDX los emite directamente.
  const headingId = node => node.tagName === 'H2' ? node.id
    : node.tagName === 'DIV' && node.classList.contains('sl-heading-wrapper')
      ? node.querySelector('h2')?.id : undefined;
  const legal = nodes.findIndex(node => headingId(node) === 'texto-legal-consolidado-boe');
  const study = nodes.findIndex(node => headingId(node) === 'elaboración-de-estudio');
  const provenance = nodes.findIndex((node, index) => index > study && node.tagName === 'P' &&
    node.text.trim().startsWith('Texto oficial del BOE') && node.querySelector('a[href]'));
  if (legal < 0 || study <= legal || provenance <= study) return html;
  const literal = nodes.slice(legal + 1, study).join('');
  const elaboration = nodes.slice(study + 1, provenance);
  const hasStudy = elaboration.some(node => node.tagName && node.tagName !== 'SCRIPT' || !node.tagName && node.text?.trim());
  const source = `<div class="legislation-provenance">${nodes[provenance]}</div>`;
  const extra = nodes.slice(provenance + 1).join('');
  // Sólo se elimina de la presentación el aviso de importación; queda en la fuente.
  const prefix = nodes.slice(0, legal).filter(node => !(node.tagName === 'P' &&
    /^(?:🟢|🟡|⚪)\s+(?:Elaboración importada|Sin elaboración detectada)/.test(node.text.trim()))).join('');
  if (!hasStudy) return `${prefix}<section id="texto-legal-consolidado-boe" class="legislation-literal">${literal}</section>${source}${extra}`;
  return `${prefix}<div id="elaboración-de-estudio" class="legislation-study">${elaboration.join('')}</div>
    <details id="texto-legal-consolidado-boe" class="legislation-official">
      <summary>Texto oficial (BOE)</summary>
      <div class="legislation-literal">${literal}</div>${source}
    </details>${extra}`;
}
