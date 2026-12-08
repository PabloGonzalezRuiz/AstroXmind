// Git Data API transaction. The caller supplies an authenticated JSON request.
const validSha=s=>typeof s==='string'&&/^[a-f0-9]{40}$/.test(s);
const requireSha=s=>{if(!validSha(s))throw Error('GITHUB_CONFLICT');return s;};
const safePath=p=>typeof p==='string'&&/^(src\/content\/docs\/fuentes\/|semantic\/objects\/)/.test(p)&&p.split('/').every(s=>s&&s!=='.'&&s!=='..')&&!/[\\\x00-\x1f]/.test(p);
export async function saveSemanticTransaction({request,branch,expectedHead,files,message}){
 requireSha(expectedHead);
 if(!/^[a-zA-Z0-9/_-]+$/.test(branch)||!Object.keys(files).length||!Object.entries(files).every(([p,c])=>safePath(p)&&typeof c==='string'))throw Error('SEM_INVALID');
 const ref='/git/ref/heads/'+branch;
 const head=async()=>requireSha((await request(ref)).object?.sha);
 if(await head()!==expectedHead)throw Error('GITHUB_CONFLICT');
 const base=await request('/git/commits/'+expectedHead);
 const tree=await request('/git/trees','POST',{base_tree:requireSha(base.tree?.sha),tree:Object.entries(files).map(([path,content])=>({path,mode:'100644',type:'blob',content}))});
 const commit=await request('/git/commits','POST',{message,tree:requireSha(tree.sha),parents:[expectedHead]});
 const sha=requireSha(commit.sha);
 if(await head()!==expectedHead)throw Error('GITHUB_CONFLICT');
 // Non-force update rejects a concurrent divergent commit.
 const updated=await request('/git/refs/heads/'+branch,'PATCH',{sha,force:false});
 if(updated.object?.sha!==sha)throw Error('GITHUB_CONFLICT');
 const verified=await request('/git/commits/'+sha);
 if(verified.tree?.sha!==tree.sha||verified.parents?.length!==1||verified.parents[0].sha!==expectedHead)throw Error('GITHUB_CONFLICT');
 for(const [path,content] of Object.entries(files)){
  const file=await request('/contents/'+path.split('/').map(encodeURIComponent).join('/')+'?ref='+sha);
  if(file.type!=='file'||file.encoding!=='base64'||typeof file.content!=='string')throw Error('GITHUB_CONFLICT');
  const actual=new TextDecoder().decode(Uint8Array.from(atob(file.content.replace(/\s/g,'')),c=>c.charCodeAt(0)));
  if(actual!==content)throw Error('GITHUB_CONFLICT');
 }
 return {sha,tree:tree.sha};
}
