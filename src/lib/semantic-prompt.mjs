export function buildSemanticPrompt(rules,item,{explicitHeading=true}={}){
 const {provenance,source}=item;
 const heading=explicitHeading?'\nPrimera fila exacta: - **'+provenance.title+'** [role=heading; readable=true; numbering=none]':'\nTítulo del objetivo: '+provenance.title;
 return rules+'\n\n## OBJETIVO (único texto que debes transformar)\nProcedencia: '+JSON.stringify(provenance)+heading+'\nTexto literal objetivo:\n'+source;
}
