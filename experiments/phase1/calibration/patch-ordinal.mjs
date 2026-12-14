// Patch only disposable runner checkouts, never the tracked production pin.
import {readFileSync,writeFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {join,resolve} from 'node:path';
const [baseArg,creatorArg]=process.argv.slice(2);
if(!baseArg||!creatorArg)throw Error('Two disposable checkouts required');
const base=resolve(baseArg),creator=resolve(creatorArg);
if(!process.env.RUNNER_TEMP||![base,creator].every(p=>p.startsWith(resolve(process.env.RUNNER_TEMP)+'/')))throw Error('Disposable runner paths required');
function check(dir,sha){
 if(execFileSync('git',['rev-parse','HEAD'],{cwd:dir,encoding:'utf8'}).trim()!==sha)throw Error('Wrong revision');
 if(execFileSync('git',['status','--porcelain','--untracked-files=no'],{cwd:dir,encoding:'utf8'}).trim())throw Error('Dirty source');
}
check(base,'0a9b5ec5e495a1da5f8539da6e59ff9823c359be');
check(creator,'1214f7a3c46fff0a36c1ec5a61a02d7c93e3277c');
const prior=String.raw`/^(?:\d+(?:\.\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]|[IVXLCDMivxlcdm]+)[.)]$/u`;
const next=String.raw`/^(?:(?:\d+(?:\.\d+)*|[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]|[IVXLCDMivxlcdm]+)[.)]|[1-9]\d*\.[ºª])$/u`;
for(const [dir,file] of [[base,'native-enumeration.ts'],[creator,'native-enumeration.ts'],[creator,'native-treetable-create.ts']]){
 const p=join(dir,'src/adapters/xmind',file),s=readFileSync(p,'utf8');
 if(s.split(prior).length!==2)throw Error('Unexpected regex '+file);
 writeFileSync(p,s.replace(prior,next));
}
