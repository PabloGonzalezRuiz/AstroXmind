export function buildSemanticPrompt(rules,item){
 const {provenance,source}=item;
 return rules+'\n\n## OBJETIVO (único texto que debes transformar)\nProcedencia: '+JSON.stringify(provenance)+'\nPrimera fila exacta: - **'+provenance.title+'** [role=heading; readable=true; numbering=none]\nTexto literal objetivo:\n'+source;
}
