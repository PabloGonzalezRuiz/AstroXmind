import config from '../../../../config/profiles/device-tcl.json';
const storage='astroxmind:tree-appearance:v1';
export function normalizeAppearance(value){
 const profile=['contrast','color'].includes(value?.profile)?value.profile:'default';
 const size=Number(value?.size);
 return {profile,size:Number.isFinite(size)&&size>=14&&size<=28?size:18};
}
export function installTreeAppearance(doc){
 const win=doc.defaultView,root=doc.documentElement;
 let saved;try{saved=JSON.parse(win.localStorage.getItem(storage));}catch{}
 let state=normalizeAppearance(saved);
 const tables=()=>doc.querySelectorAll('astro-xmind-tree-table');
 const paint=()=>{
  root.dataset.axTreeAppearance=state.profile;
  const type=config.typography;
  root.style.setProperty('--ax-tree-size',state.size===18?type.sizeRem+'rem':state.size/16+'rem');
  root.style.setProperty('--ax-tree-line-height',String(type.lineHeight));
  root.style.setProperty('--ax-tree-normal',String(type.normalWeight));
  root.style.setProperty('--ax-tree-bold',String(type.boldWeight));
  root.style.setProperty('--ax-tree-family',(/Android/i.test(win.navigator.userAgent)?['Roboto',...type.family.filter(f=>f!=='Roboto')]:type.family).map(f=>f.includes(' ')?'"'+f+'"':f).join(','));
  const p=config.profiles[state.profile];
  if(p?.levels){root.style.setProperty('--ax-tree-fg',p.foreground);p.levels.forEach((c,i)=>{root.style.setProperty('--ax-tree-bg-'+i,c);root.style.setProperty('--ax-tree-border-'+i,p.borders[i]);});}
  for(const s of doc.querySelectorAll('[data-ax-tree-appearance]'))s.value=state.profile;
  for(const s of doc.querySelectorAll('[data-ax-tree-size]'))s.value=String(state.size);
 };
 if(!tables().length)return;
 const bar=doc.createElement('div');bar.className='ax-tree-appearance-controls';bar.setAttribute('data-reading-ignore','true');
 const label=doc.createElement('label');label.textContent='Perfil visual ';
 const select=doc.createElement('select');select.dataset.axTreeAppearance='';
 for(const [id,title] of [['default','Original'],['contrast',config.profiles.contrast.label],['color',config.profiles.color.label]]){const o=doc.createElement('option');o.value=id;o.textContent=title;select.append(o);}
 label.append(select);bar.append(label);
 const sizeLabel=doc.createElement('label');sizeLabel.textContent=' Tamaño (px) ';
 const size=doc.createElement('input');size.type='number';size.min='14';size.max='28';size.step='1';size.dataset.axTreeSize='';sizeLabel.append(size);bar.append(sizeLabel);
 const update=()=>{state=normalizeAppearance({profile:select.value,size:size.value});try{win.localStorage.setItem(storage,JSON.stringify(state));}catch{}paint();};
 select.addEventListener('change',update);size.addEventListener('change',update);
 tables()[0].before(bar);paint();
}
