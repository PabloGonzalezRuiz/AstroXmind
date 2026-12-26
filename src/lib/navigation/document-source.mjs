import {parseDocument} from 'yaml';
import {validateNavigation} from './index.mjs';

export const contentDirectory='src/content/docs/';
export const documentExtensions=/\.(?:md|mdx|markdown|mdown|mkdn|mkd|mdwn)$/;
export function isDocumentPath(path){
 return typeof path==='string'&&path.startsWith(contentDirectory)&&!/[\\\u0000-\u001f]/u.test(path)&&path.split('/').every(p=>p&&p!=='.'&&p!=='..')&&!path.split('/').at(-1).startsWith('_')&&documentExtensions.test(path);
}
export function splitDocumentSource(source,label='documento'){
 const match=typeof source==='string'&&source.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
 if(!match)throw Error('Navegación: falta frontmatter YAML en '+label+'.');
 const yaml=parseDocument(match[1],{uniqueKeys:true});
 if(yaml.errors.length)throw Error('Navegación: YAML inválido en '+label+': '+yaml.errors[0].message);
 const data=yaml.toJS();
 if(!data||typeof data!=='object'||Array.isArray(data))throw Error('Navegación: frontmatter inválido en '+label+'.');
 return {yaml,data,header:match[0],body:source.slice(match[0].length)};
}
export function documentUrl(path,slug,base='/',trailingSlash='ignore',format='directory'){
 if(slug!==undefined&&typeof slug!=='string')throw Error('Navegación: slug inválido en '+path+'.');
 let route=slug??path.replace(documentExtensions,'').replace(/(^|\/)index$/,'');
 if(route.startsWith('/')||route.includes('\\')||route.split('/').some(part=>part==='..'||part==='.')||/[#?]/.test(route))throw Error('Navegación: ruta no soportada '+route+'.');
 route=route.replace(/\/$/,'');
 const prefix='/'+base.split('/').filter(Boolean).join('/');
 const suffix=route.split('/').filter(Boolean).map(encodeURIComponent).join('/');
 let url=prefix.replace(/\/$/,'')+'/'+suffix;
 if(suffix&&(trailingSlash==='always'||(trailingSlash==='ignore'&&format==='directory')))url+='/';
 return url;
}
export function sourceEntry(path,source){
 if(!isDocumentPath(path))throw Error('Ruta documental inválida: '+path);
 const {data}=splitDocumentSource(source,path);
 validateNavigation(data.navigation,path);
 const relative=path.slice(contentDirectory.length);
 return {source:relative,title:data.title,navigation:data.navigation,draft:data.draft,url:documentUrl(relative,data.slug)};
}
