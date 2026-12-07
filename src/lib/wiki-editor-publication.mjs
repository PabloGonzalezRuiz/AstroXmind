/** Check the exact saved source in the published HTML, not just a successful build. */
export function matchesPublishedSource(window, html, path, source) {
  const page = new window.DOMParser().parseFromString(html, 'text/html');
  const editor = [...page.querySelectorAll('[data-wiki-editor]')].find(candidate => candidate.dataset.sourcePath === path);
  const textarea = editor?.querySelector('textarea');
  return !!textarea && textarea.value === source.replace(/\r\n/g, '\n');
}

export async function waitForPublication(window, { path, source, commit, signal, timeout = 180000, interval = 4000 }) {
  const deadline = Date.now() + timeout;
  const url = new URL(window.location.href);
  url.hash = '';
  url.searchParams.set('_astroxmind_revision', commit);
  while (!signal.aborted && Date.now() < deadline) {
    try {
      const response = await window.fetch(url.href, { cache: 'no-store', redirect: 'error', signal: window.AbortSignal.any([signal, window.AbortSignal.timeout(Math.min(10000, Math.max(1, deadline - Date.now())))]) });
      if (response.ok && matchesPublishedSource(window, await response.text(), path, source)) return true;
    } catch { /* The CDN or network may be temporarily unavailable. */ }
    if (signal.aborted || Date.now() >= deadline) break;
    await new Promise(resolve => {
      const finish = () => { window.clearTimeout(timer); signal.removeEventListener('abort', finish); resolve(); };
      const timer = window.setTimeout(finish, Math.min(interval, Math.max(0, deadline - Date.now())));
      signal.addEventListener('abort', finish, { once: true });
      if (signal.aborted) finish();
    });
  }
  return false;
}


// Keep only revision metadata. A digest compares exact normalized source even
// when a manual GitHub edit retains an old revision marker.
export async function publicationDigest(window, source) {
  const bytes = new TextEncoder().encode(source.replace(/\r\n/g, '\n'));
  const hash = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(hash), x=>x.toString(16).padStart(2,'0')).join('');
}
export function publicationRevision(source) {
  return /^---\r?\n# astroxmind-revision: ([a-f0-9-]{36}) /i.exec(source)?.[1] ?? null;
}
export function publicationState(publishedDigest, saved) {
  if (!saved || !/^[a-f0-9]{64}$/.test(saved.digest) || !publishedDigest) return 'unknown';
  return publishedDigest === saved.digest ? 'published' : 'outdated';
}
export function installPublicationIndicator(root, source) {
  const window=root.ownerDocument.defaultView;
  const path=root.dataset.sourcePath;
  const key='astroxmind:publication:'+path;
  const displays=[...root.querySelectorAll('[data-publication-state]')];
  const revision=publicationRevision(source);
  let currentDigest, saved, generation=0, displayGeneration=0;
  let state='unknown';
  const labels={unknown:'Estado remoto desconocido',published:'Publicación confirmada',outdated:'Página desactualizada respecto a la revisión conocida',saved:'Guardado en GitHub',publishing:'Comprobando publicación…',pending:'Publicación pendiente de confirmar',error:'Operación no confirmada'};
  function show(next){
    displayGeneration++;
    state=next;
    for(const node of displays){
      node.dataset.publicationState=next;
      node.textContent=labels[next]+' · Servida: '+(revision?.slice(0,8)??'sin marca')+(saved?.commit?' · GitHub: '+saved.commit.slice(0,7):saved?.revision?' · GitHub: '+saved.revision.slice(0,8):saved?.digest?' · GitHub: '+saved.digest.slice(0,8):'');
    }
  }
  function restore(){
    try{
      const data=JSON.parse(window.localStorage.getItem(key)||'null');
      if(data&&/^[a-f0-9]{64}$/.test(data.digest)) saved={digest:data.digest,commit:/^[a-f0-9]{40}$/.test(data.commit??'')?data.commit:null,revision:typeof data.revision==='string'&&/^[a-f0-9-]{36}$/.test(data.revision)?data.revision:null};
    }catch{/* Storage optional. */}
  }
  restore();show('unknown');
  const ready=publicationDigest(window,source).then(digest=>{currentDigest=digest;if(generation===0&&displayGeneration===1)show(publicationState(digest,saved));}).catch(()=>{});
  async function observe(remote,commit=null,next=null){
    const sequence=++generation;
    if(next)show(next);
    const displaySequence=displayGeneration;
    try{
      const digest=await publicationDigest(window,remote);
      if(sequence!==generation)return;
      saved={digest,commit:/^[a-f0-9]{40}$/.test(commit??'')?commit:null,revision:publicationRevision(remote)};
      try{window.localStorage.setItem(key,JSON.stringify(saved));}catch{/* Storage optional. */}
      await ready;
      if(sequence===generation&&displaySequence===displayGeneration)show(next??publicationState(currentDigest,saved));
    }catch{if(sequence===generation&&displaySequence===displayGeneration)show('unknown');}
  }
  window.addEventListener('storage',event=>{if(event.key===key){const sequence=++generation;saved=undefined;restore();const displaySequence=displayGeneration;void ready.then(()=>{if(sequence===generation&&displaySequence===displayGeneration)show(publicationState(currentDigest,saved));});}});
  return {observe,show,get state(){return state;}};
}
