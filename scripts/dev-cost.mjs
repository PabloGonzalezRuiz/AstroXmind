// Advisory only: never used as a build or merge gate.
import {readFileSync} from 'node:fs';
const scripts=JSON.parse(readFileSync(new URL('../package.json',import.meta.url),'utf8')).scripts;
console.log(JSON.stringify({policy:'DEV-COST: group related changes; do not rerun green checks',critical:['check','build','semantic:check'],optional:['test:visual','test:diagnostics:full','obs:gate:strict'],main:{expectedWikiBuilds:1,source:'successful CI push on current main, exact SHA and run ID'},pullRequest:{expectedWikiBuilds:2,reason:'preserve existing required check names until protection can be inspected'},available:Object.keys(scripts)},null,2));
