const check=(ok,msg)=>{if(!ok) throw Error(msg)}
const norm=s=>s.trim().replace(/\s+/gu,' ')
const valid=(s)=>typeof s==='string' && !!s.trim() && s===s.trim() && !/[\r\n*<>[\]\\]/u.test(s)
function keys(o,k){
 check(o && typeof o==='object' && !Array.isArray(o) && Object.keys(o).sort().join(' ')==k,'Campos incorrectos')
}
export function convert(a,source){
 keys(a,'estado motivo nodos tema titulo')
 if(a.estado==='REQUIERE REVISION'){
  check(valid(a.motivo)&&a.titulo===''&&a.tema===''&&Array.isArray(a.nodos)&&!a.nodos.length,'Aviso incorrecto')
  throw Error(a.motivo)
 }
 const [title,...body]=source.trim().split(/\r?\n/)
 check(a.estado==='OK'&&a.motivo===''&&a.titulo===title&&valid(a.tema)&&a.tema===a.tema.toUpperCase(),'Cabecera incorrecta')
 const lines=['- **'+title+' — '+a.tema+'** [role=heading; readable=true; numbering=none]']
 const parts=body.join('\n').trim().split(/\n+(?=\d+\. )/)
 check(Array.isArray(a.nodos)&&a.nodos.length===parts.length,'Apartados incorrectos')
 let words=[]
 function walk(n,d){
  keys(n,'destacado hijos texto tipo')
  const {tipo:k,texto:t,destacado:b,hijos:h}=n
  check(valid(t)&&typeof b==='boolean'&&Array.isArray(h)&&['original','texto','descriptor','editorial'].includes(k),'Nodo inválido')
  check((d===1)===(k==='original'),'Marcador fuera de ámbito')
  check(k==='original'||(!/^(y|e|o|u|ni|cada|de|por|con|en|a|del|para|entre|sin)[.,;:]*$/iu.test(t)&&/[\p{L}\p{N}]/u.test(t)),'Fragmento aislado «'+t+'»')
  let label=b?'**'+t+'**':t, attr='numbering=none'
  if(k==='descriptor'){
   check(h.length&&t===t.toUpperCase()&&t!==a.tema,'Descriptor incorrecto')
   label='**'+t+'**';attr='role=descriptor; readable=false; numbering=none'
  }else words.push(t)
  if(k==='original'){
   check(h.length&&!b,'Marcador sin contenido o destacado')
   label=t.replace('.','\\.');attr='numberingOrigin=original; numbering=none'
  }
  if(k==='editorial')attr='numbering=arabic; numberingOrigin=editorial'
  lines.push('  '.repeat(d)+'- '+label+' ['+attr+']')
  check(h.filter(c=>c?.tipo==='editorial').length!==1,'Serie con un solo miembro bajo «'+t+'»')
  for(const child of h)walk(child,d+1)
 }
 a.nodos.forEach((n,i)=>{
  words=[]
  check(n?.texto===String(i+1)+'.','Marcador incorrecto')
  walk(n,1)
  check(norm(words.join(' '))===norm(parts[i]),'Diferencia literal o de ámbito en apartado '+(i+1))
 })
 return lines.join('\n')
}
