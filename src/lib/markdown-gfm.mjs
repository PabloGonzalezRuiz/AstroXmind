import {micromark} from 'micromark';
import {gfm,gfmHtml} from 'micromark-extension-gfm';

// El llamador decide si debe preparar saltos de TreeTable o retirar una cerca PMD.
export function renderEditorMarkdown(markdown){
  return micromark(markdown,{extensions:[gfm()],htmlExtensions:[gfmHtml()]});
}
