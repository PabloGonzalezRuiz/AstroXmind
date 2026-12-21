import config from '../../../../config/profiles/device-tcl.json';
const storage='astroxmind:tree-appearance:v1';
export function normalizeAppearance(value){
 const profile=['default','contrast','color'].includes(value?.profile)?value.profile:'contrast';
 const size=Number(value?.size);
 return {profile,size:Number.isFinite(size)&&size>=14&&size<=28?Math.round(size):18};
}
const stores=new WeakMap();
function appearanceStore(doc){
 if(stores.has(doc))return stores.get(doc);
 const win=doc.defaultView,root=doc.documentElement;
 let saved;try{saved=JSON.parse(win.localStorage.getItem(storage));}catch{}
 let state=normalizeAppearance(saved);
 const paint=()=>{
  root.dataset.axTreeAppearance=state.profile;
  const type=config.typography;
  root.style.setProperty('--ax-tree-structural-background',config.structuralBackground);
  root.style.setProperty('--ax-tree-size',state.size===18?type.sizeRem+'rem':state.size/16+'rem');
  root.style.setProperty('--ax-tree-line-height',String(type.lineHeight));
  root.style.setProperty('--ax-tree-normal',String(type.normalWeight));
  root.style.setProperty('--ax-tree-bold',String(type.boldWeight));
  root.style.setProperty('--ax-tree-family',(/Android/i.test(win.navigator.userAgent)?['Roboto',...type.family.filter(f=>f!=='Roboto')]:type.family).map(f=>f.includes(' ')?'"'+f+'"':f).join(','));
  const p=config.profiles[state.profile];
  if(p?.levels){root.style.setProperty('--ax-tree-fg',p.foreground);p.levels.forEach((c,i)=>{root.style.setProperty('--ax-tree-bg-'+i,c);root.style.setProperty('--ax-tree-border-'+i,p.borders[i]);});}
  for(const s of doc.querySelectorAll('select[data-ax-tree-appearance]'))s.value=state.profile;
  for(const s of doc.querySelectorAll('[data-ax-tree-size]'))s.value=String(state.size);
 };
 const store={get state(){return state;},update(value){state=normalizeAppearance(value);try{win.localStorage.setItem(storage,JSON.stringify(state));}catch{}paint();},paint};
 stores.set(doc,store);paint();return store;
}
export function installTreeAppearance(table){
 const doc=table.ownerDocument,frame=table.querySelector('.tree-table-frame');
 if(!frame)return;
 const store=appearanceStore(doc);
 if(frame.querySelector(':scope > .ax-tree-appearance-controls')){store.paint();return;}

 const bar=doc.createElement('div');bar.className='ax-tree-appearance-controls';bar.setAttribute('data-reading-ignore','true');
 const label=doc.createElement('label');const profileText=doc.createElement('span');profileText.className='tree-toolbar-label';profileText.textContent='Perfil visual ';label.append(profileText);
 const select=doc.createElement('select');select.dataset.axTreeAppearance='';select.setAttribute('aria-label','Perfil visual');select.title='Perfil visual';
 for(const [id,title] of [['default','Original'],['contrast',config.profiles.contrast.label],['color',config.profiles.color.label]]){const o=doc.createElement('option');o.value=id;o.textContent=title;select.append(o);}
 label.append(select);bar.append(label);
 const sizeLabel=doc.createElement('label');const sizeText=doc.createElement('span');sizeText.className='tree-toolbar-label';sizeText.textContent=' Tamaño (px) ';sizeLabel.append(sizeText);
 const size=doc.createElement('input');size.type='number';size.min='14';size.max='28';size.step='1';size.dataset.axTreeSize='';size.setAttribute('aria-label','Tamaño de letra en píxeles');size.title='Tamaño de letra en píxeles';
 const group=doc.createElement('span');group.className='ax-tree-size-stepper';
 const minus=doc.createElement('button'),plus=doc.createElement('button');
 for(const [button,delta,title] of [[minus,-1,'Reducir tamaño de letra'],[plus,1,'Aumentar tamaño de letra']]){button.type='button';button.textContent=delta<0?'−':'+';button.setAttribute('aria-label',title);button.title=title;button.dataset.axTreeSizeStep=String(delta);button.addEventListener('click',()=>{size.value=String(Math.max(14,Math.min(28,store.state.size+delta)));update();});}
 group.append(minus,size,plus);sizeLabel.append(group);bar.append(sizeLabel);
 const update=()=>store.update({profile:select.value,size:size.value});
 select.addEventListener('change',update);size.addEventListener('change',update);size.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();update();}});
 frame.insertBefore(bar,frame.querySelector(':scope > .tree-table-scroll'));store.paint();
}

