// Conservative document pipeline: no linguistic transformations.
export function cleanLaw(raw){
 if(typeof raw!=='string')throw new TypeError('Expected plain text');
 return raw.replace(/^\uFEFF/u,'').replace(/\r\n?/gu,'\n').trim();
}
export function splitLaw(raw){
 const cleaned=cleanLaw(raw);
 const reject=reason=>({ok:false,reason,cleaned,articles:[]});
 const headings=[...cleaned.matchAll(/^Artículo ([1-9]\d*)[ \t]*\.?[ \t]*$/gmu)];
 if(!headings.length||headings[0].index!==0)return reject('Cabecera inicial no inequívoca');
 if(/^[ \t]*(?:(?:Artículo|ARTÍCULO)\b|(?:Art|ART)\.[ \t]*[0-9]).*$/mu.test(cleaned.replace(/^Artículo [1-9]\d*[ \t]*\.?[ \t]*$/gmu,'')))return reject('Posible cabecera no reconocida');
 const articles=[];
 for(let i=0;i<headings.length;i++){
  const m=headings[i],number=Number(m[1]),end=headings[i+1]?.index??cleaned.length;
  if(!Number.isSafeInteger(number)||(i&&number!==articles[i-1].number+1))return reject('Numeración no consecutiva');
  const body=cleaned.slice(m.index+m[0].length,end).trim();
  if(!body)return reject('Artículo vacío');
  articles.push({number,heading:m[0],body,raw:cleaned.slice(m.index,end)});
 }
 if(articles.map(a=>a.raw).join('')!==cleaned)return reject('Reconstrucción no exacta');
 return {ok:true,cleaned,articles};
}
