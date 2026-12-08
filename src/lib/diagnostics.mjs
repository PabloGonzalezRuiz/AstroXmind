// OBS-01: no free-form data is ever stored or exported. The caller chooses
// a registered phase; errors are reduced to a fixed code and type.
import {tt05CoreCommit} from './tt05-core-pin.mjs';
export const diagnosticPhases = Object.freeze([
  'runtime.script','runtime.promise','runtime.resource','runtime.bootstrap',
  'xmind.open','xmind.core','xmind.read','xmind.project','xmind.export','xmind.download',
  'editor.github','editor.preview','programa.editor','temario.editor','convocatoria.load',
  'convocatoria.cps','convocatoria.review','convocatoria.save','estudio.operation',
  'indice.load','lectura.audio','quiz.import','tarjetas.import','github.settings','private.access','navigation.reference',
  'treetable.geometry','quality.gate','diagnostics.transport','matrix.render','tree.render','navigation.scroll','editor.persist','pmd.parse','pmd.validate',
]);
const ecoStages=['session','panel','unlock','segment','synthesis','decode','first-audio','pause','resume','restore','model-load','model-reuse','gap','prefetch','prefetch-hit'];
const phases = new Set([...diagnosticPhases,...ecoStages.map(stage=>'lectura.audio.'+stage)]);
const outcomes = new Set(['start','ok','error','warning','cancelled']);
const failureKinds = new Set(['expected','unexpected']);
const viewports = new Set(['compact','medium','wide','unknown']);
const viewportClass = width => Number.isFinite(width)&&width>0 ? width<640?'compact':width<1024?'medium':'wide' : 'unknown';
const codes = new Set(['UNKNOWN','TREE_NUMBER_RANGE','TREE_NUMBER_FORMAT_INVALID','OBS_GATE_REJECTED','OBS_TRANSPORT_DISABLED','OBS_CONSENT_REQUIRED','OBS_REPORT_INVALID','OBS_SEND_FAILED','OBS_RECEIPT_INVALID','MATRIX_DUPLICATE_COLUMN','MATRIX_LEADING_COLUMN','MATRIX_VISUAL_ORDER','TTS_CUES_INVALID','TTS_CUES_UNAVAILABLE','TTS_PLAY_FAILED','REFERENCE_HASH_INVALID','REFERENCE_TARGET_MISSING','REFERENCE_SCROLL_FAILED','GITHUB_NETWORK_FAILED','GITHUB_AUTH_INVALID','GITHUB_PERMISSION_DENIED','GITHUB_CONFLICT','GITHUB_RESPONSE_FAILED','BOOTSTRAP_FAILED','CORE_LOAD_FAILED','FILE_READ_FAILED','RUNTIME_ERROR','RESOURCE_ERROR','UNHANDLED_REJECTION','SIZE_LIMIT',
  'SEM_SOURCE_UNVERIFIED','SEM_STALE','SEM_PROTECTED','SEM_UNSUPPORTED','SEM_INVALID','TT05_ASTRO_SCOPE','TT05_ASTRO_TOPOLOGY','TT05_ASTRO_IDENTITY','TT05_ASTRO_UNSUPPORTED_EDIT','TT05_ASTRO_RICH_TITLE',
  'XMIND_TOPIC_ID','XMIND_SHEET_ID','XMIND_ARCHIVE_SIZE','XMIND_COMPRESSION','XMIND_DUPLICATE_ENTRY','XMIND_ENTRY_LIMIT','XMIND_ENTRY_NAME','XMIND_JSON_INVALID','XMIND_JSON_LIMIT','XMIND_JSON_MISSING','XMIND_JSON_SHAPE','XMIND_LIMIT_OPTION','XMIND_MANIFEST_ENTRY_MISSING','XMIND_OPTIONAL_MISSING','XMIND_TOPIC_LIMIT','XMIND_TOTAL_LIMIT','XMIND_UNSUPPORTED_FORMAT','XMIND_ZIP_INDEX','XMIND_ZIP_INVALID','XMIND_ZIP_SIZE',
  'TT05_BINDING','TT05_EDIT_ID','TT05_EXTENSION','TT05_NEW_DIAGNOSTIC','TT05_ORIGIN','TT05_PMD_IDENTITY','TT05_REFERENCE_ID','TT05_RICH_TITLE','TT05_ROUNDTRIP','TT05_SCOPE','TT05_SOURCE','TT05_TITLE_AMBIGUOUS','TT05_TITLE_EMPTY','TT05_TOPOLOGY','TT05_UNSUPPORTED_EDIT',
  'ENUM_AMBIGUOUS_PREFIX','ENUM_MARKER_COUNTER_CONFLICT','ENUM_NATIVE_UNMAPPED',
  'DOWNLOAD_FALLBACK','DOWNLOAD_NAME_INVALID','TTS_TREE_PLAN_INVALID','TTS_TREE_SELECTION_EMPTY','TTS_TREE_UNAVAILABLE','TTS_TREE_VOICE_UNAVAILABLE','TTS_TREE_TARGET_MISSING','TTS_PIPER_LOAD_FAILED','TTS_PIPER_SYNTH_FAILED','EDITOR_SIZE_LIMIT','EXPORT_FORMAT_INVALID','USER_CANCELLED','FLOAT_INVALID_GEOMETRY','FLOAT_POTENTIAL_OVERLAP']);
const types = new Set(['Error','TypeError','RangeError','SyntaxError','ReferenceError','AbortError','SecurityError','NotAllowedError','NetworkError','NativeReadError']);
const browsers=new Set(['safari','chrome','firefox','edge','other']);
const platforms=new Set(['ios','android','windows','macos','linux','other']);
const instances = new WeakMap();
const limit = 100;

export function diagnosticCode(error) {
  // Match only the fixed leading code, never retain the message suffix.
  let candidate='';
  try { const code=error?.code;if(codes.has(code))return code;const message=typeof error==='string'?error:error?.message;candidate=typeof message==='string'?message:''; } catch { return 'UNKNOWN'; }
  const prefix = candidate.match(/^[A-Z][A-Z0-9_]+(?=[:\s]|$)/)?.[0];
  return codes.has(prefix) ? prefix : 'UNKNOWN';
}

const surfaces=new Set(['xmind','editor-programa','editor-programa-v2','editor-temario-convocatoria','oposiciones','control-estudio','laboratorio-indice','configuracion','privado','frame-ejemplo','wiki']);
export function createDiagnostics({release='local', surface='wiki', browser='other',platform='other', now=()=>Date.now(),viewport=()=> 'unknown'}={}) {
  const revision = typeof release==='string'&&/^[a-f0-9]{7,40}$/.test(release) ? release : 'local';
  const events = [];
  const started = now();
  let dropped = 0;
  let sequence = 0;
  function record(phase,outcome,error,operation,kind,durationMs,session) {
      if (!phases.has(phase) || !outcomes.has(outcome)) return;
      const event = {phase,outcome,elapsedMs:Math.max(0,Math.round((now()-started)/100)*100)};
      if(Number.isSafeInteger(operation)&&operation>0&&operation<=sequence)event.operation=operation;
      if(Number.isSafeInteger(durationMs)&&durationMs>=0)event.durationMs=durationMs;
      if(Number.isSafeInteger(session)&&session>0)event.session=session;
      if(outcome==='error'&&failureKinds.has(kind))event.kind=kind;
      if (outcome === 'error' || outcome === 'warning' || outcome === 'cancelled') {
        event.code = diagnosticCode(error);
        event.type = 'Error';
        try { const name=error?.name; if(types.has(name))event.type=name; } catch { /* diagnostic never disrupts operation */ }
      }
      if (events.length === limit) { events.shift(); dropped++; }
      events.push(event);
  }
  return Object.freeze({
    record,
    begin() {
      const operation=++sequence, starts=new Map();
      return Object.freeze({record(phase,outcome,error,kind){
        if(!phases.has(phase)||!outcomes.has(outcome))return;
        let duration;
        if(outcome==='start')starts.set(phase,now());
        else if(outcome!=='warning'&&starts.has(phase)){
          duration=Math.max(0,Math.round((now()-starts.get(phase))/100)*100);starts.delete(phase);
        }
        record(phase,outcome,error,operation,kind,duration);
      }});
    },
    report() { let size='unknown';try{const v=viewport();if(viewports.has(v))size=v;}catch{} return {schemaVersion:1,viewport:size,revision,coreRevision:tt05CoreCommit,surface:surfaces.has(surface)?surface:'wiki',browser:browsers.has(browser)?browser:'other',platform:platforms.has(platform)?platform:'other',events:events.map(event=>({...event})),dropped}; },
    clear() { events.length=0; dropped=0; },
  });
}

export function diagnosticsFor(win,options={}) {
  if (!win) return createDiagnostics(options);
  let instance=instances.get(win);
  if (!instance) {
    const candidate=win.location?.pathname?.split('/').filter(Boolean).at(-1);
    const ua=win.navigator?.userAgent??'';
    const platform=/iPad|iPhone|iPod/i.test(ua)?'ios':/Android/i.test(ua)?'android':/Windows/i.test(ua)?'windows':/Macintosh/i.test(ua)?'macos':/Linux/i.test(ua)?'linux':'other';
    const browser=/Edg(?:e|A|iOS)?\//i.test(ua)?'edge':/Firefox|FxiOS/i.test(ua)?'firefox':/Chrome|CriOS/i.test(ua)?'chrome':/Safari/i.test(ua)?'safari':'other';
    instance=createDiagnostics({release:win.document?.querySelector('meta[name="ax-diagnostics-release"]')?.content,surface:candidate,platform,browser,viewport:()=>viewportClass(win.innerWidth),...options}); instances.set(win,instance);
  }
  return instance;
}

const installed=new WeakSet();
export function installDiagnostics(win,options={}) {
  const diagnostics=diagnosticsFor(win,options);
  if (installed.has(win)) return diagnostics;
  installed.add(win);
  win.addEventListener('error',event=>{
    if(event.target===win) diagnostics.record('runtime.script','error','RUNTIME_ERROR',undefined,'unexpected');
    else diagnostics.record('runtime.resource','error','RESOURCE_ERROR',undefined,'unexpected');
  },true);
  win.addEventListener('unhandledrejection',()=>diagnostics.record('runtime.promise','error','UNHANDLED_REJECTION',undefined,'unexpected'));
  win.addEventListener('astroxmind:component-diagnostic',event=>{
    const code=event.detail?.code;
    if(event.detail?.phase==='treetable.geometry'&&(code==='FLOAT_INVALID_GEOMETRY'||code==='FLOAT_POTENTIAL_OVERLAP'))diagnostics.record('treetable.geometry','warning',code);
    if(event.detail?.phase==='lectura.audio'){
      const {outcome,kind}=event.detail;
      if(outcome==='start'||outcome==='ok')diagnostics.record('lectura.audio',outcome);
      else if(outcome==='cancelled'&&code==='USER_CANCELLED')diagnostics.record('lectura.audio',outcome,code,undefined,'expected');
      else if(outcome==='error'&&['TTS_TREE_PLAN_INVALID','TTS_TREE_SELECTION_EMPTY','TTS_TREE_UNAVAILABLE','TTS_TREE_VOICE_UNAVAILABLE','TTS_TREE_TARGET_MISSING','TTS_PIPER_LOAD_FAILED','TTS_PIPER_SYNTH_FAILED','TTS_PLAY_FAILED'].includes(code))diagnostics.record('lectura.audio',outcome,code,undefined,kind==='expected'?'expected':'unexpected');
    }
  });
  win.addEventListener('astroxmind:eco-trace',event=>{const d=event.detail;if(!ecoStages.includes(d?.stage)||!Number.isSafeInteger(d.session)||d.session<1)return;diagnostics.record('lectura.audio.'+d.stage,d.outcome,d.code,undefined,d.kind,d.durationMs,d.session);});
  return diagnostics;
}

export function reportFailure(win,phase,error,kind='unexpected') { diagnosticsFor(win).record(phase,'error',error,undefined,kind); }

// Revalidate untrusted reports before analysis; no arbitrary keys survive.
export function sanitizeDiagnosticReport(input) {
  if(input?.schemaVersion!==1||!Array.isArray(input.events)||input.events.length>limit)return null;
  if(typeof input.revision!=='string'||!/^[a-f0-9]{7,40}$|^local$/.test(input.revision)||!surfaces.has(input.surface)||!browsers.has(input.browser)||!platforms.has(input.platform))return null;
  if(typeof input.coreRevision!=='string'||!/^[a-f0-9]{40}$/.test(input.coreRevision))return null;
  const events=[];
  for(const event of input.events){
    if(!event||!phases.has(event.phase)||!outcomes.has(event.outcome)||!Number.isSafeInteger(event.elapsedMs)||event.elapsedMs<0)return null;
    const clean={phase:event.phase,outcome:event.outcome,elapsedMs:event.elapsedMs};
    if(Number.isSafeInteger(event.operation)&&event.operation>0)clean.operation=event.operation;
    if(Number.isSafeInteger(event.durationMs)&&event.durationMs>=0)clean.durationMs=event.durationMs;
    if(event.phase.startsWith('lectura.audio.')&&Number.isSafeInteger(event.session)&&event.session>0)clean.session=event.session;
    if(event.outcome==='error'&&failureKinds.has(event.kind))clean.kind=event.kind;
    if(event.outcome==='error'||event.outcome==='warning'||event.outcome==='cancelled'){
      if(!codes.has(event.code)||!types.has(event.type))return null;
      clean.code=event.code;clean.type=event.type;
    }
    events.push(clean);
  }
  return {schemaVersion:1,...(viewports.has(input.viewport)?{viewport:input.viewport}:{}),revision:input.revision,coreRevision:input.coreRevision,surface:input.surface,browser:input.browser,platform:input.platform,events,dropped:Number.isSafeInteger(input.dropped)&&input.dropped>=0?input.dropped:0};
}
