import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { readingSegments, readingIndexAt, spokenReadingText } from '../src/lib/reading-sync.mjs';
import { studyRangeText, nextStudyChunk, createSleepTimer, createStudyWakeLock } from '../src/lib/study-reader.mjs';

test('temporizador de apagado: cuenta atrás, cancelación y expiración única aunque se suspenda el reloj', () => {
  let now = 1000, stops = 0;
  const timer = createSleepTimer(() => stops++, () => now);
  assert.equal(timer.remaining(), null);
  assert.equal(timer.start(5), true);
  assert.equal(timer.remaining(), 300);
  now += 60001;
  assert.equal(timer.remaining(), 240);
  timer.cancel();
  now += 400000;
  assert.equal(timer.remaining(), null);
  assert.equal(stops, 0);
  assert.equal(timer.start(15), true);
  now += 901000;
  assert.equal(timer.remaining(), 0);
  assert.equal(stops, 1);
  assert.equal(timer.remaining(), null);
  assert.equal(stops, 1);
  assert.equal(timer.start(0), false);
  assert.equal(timer.start(NaN), false);
  assert.equal(timer.start(721), false);
});

test('pronunciación explícita de la numeración de títulos sin cambiar texto literal', () => {
  assert.equal(spokenReadingText('1. La crisis.'), 'Punto uno. La crisis.');
  assert.equal(spokenReadingText('3.2. Bienio Conservador (1934-1936)'), 'Punto tres dos. Bienio Conservador (1934-1936)');
  assert.equal(spokenReadingText('En 1931. Se proclamó.'), 'En 1931. Se proclamó.');
  assert.equal(spokenReadingText('1931. Hecho histórico.'), '1931. Hecho histórico.');
});

test('los saltos de página no se narran ni cortan una frase a mitad', () => {
  const root = new JSDOM('<main><p>Fue sustituido por el general</p><hr><p><strong>Página 2 de 12</strong></p><p>Berenguer. Otra frase.</p><p>Página 3 de 12</p><p>Nuevo párrafo.</p></main>').window.document.querySelector('main');
  const expected = ['Fue sustituido por el general Berenguer.', 'Otra frase.', 'Nuevo párrafo.'];
  assert.deepEqual(readingSegments(root).map(s => s.text), expected);
  const marked = readingSegments(root, true);
  assert.deepEqual(marked.map(s => s.text), expected);
  assert.equal(marked[0].parts.length, 2);
  assert.ok(marked[0].parts.every(part => part.dataset.readingIndex === '0'));
});

test('repetición del mismo texto y fin de lectura normal', () => {
  assert.equal(nextStudyChunk(0, 2, true), 1);
  assert.equal(nextStudyChunk(1, 2, true), 0);
  assert.equal(nextStudyChunk(0, 1, true), 0);
  assert.equal(nextStudyChunk(1, 2), -1);
  assert.equal(nextStudyChunk(0, 0, true), -1);
});

test('selección exacta y continuación de lectura, sin notas', () => {
  const document = new JSDOM('<main><p>Una <strong>palabra</strong> y otra.<button data-reading-ignore>Nota</button></p><p>Página 2 de 6</p><p>Último texto.</p></main>').window.document;
  const root = document.querySelector('main');
  const node = root.querySelector('strong').firstChild;
  const range = document.createRange();
  range.setStart(node, 0);
  range.setEnd(node, 7);
  assert.equal(studyRangeText(root, range), 'palabra');
  range.setEnd(root, root.childNodes.length);
  assert.equal(studyRangeText(root, range), 'palabra y otra.\nÚltimo texto.');
});

test('texto completo en orden, sin duplicación ni notas, preservando las marcas', () => {
  const root = new JSDOM('<main><h2>1. <span class="study-purple">Visión general</span></h2><p><span class="study-pink study-pen">Primera</span> <span class="study-pink">frase.</span> Texto omitido. <span class="study-circle">Segunda frase.</span><button data-reading-ignore>Nota omitida</button></p><details><p class="study-pink">Respuesta oculta.</p></details><p>No narrar</p></main>').window.document.querySelector('main');
  const original = root.textContent;
  const plain = readingSegments(root).map(s => s.text);
  const marked = readingSegments(root, true);
  assert.deepEqual(plain, ['1. Visión general', 'Primera frase.', 'Texto omitido.', 'Segunda frase.', 'No narrar']);
  assert.deepEqual(marked.map(s => s.text), plain);
  assert.equal(root.textContent, original);
  assert.equal(marked[1].parts.length, 3);
  assert.equal(root.querySelector('.study-pen .reading-fragment').textContent, 'Primera');
  assert.equal(root.querySelector('details .reading-fragment'), null);
});

test('localización temporal exacta y saltos de frase', () => {
  const cues = [{start:0,end:2},{start:2,end:5},{start:5,end:8}];
  assert.equal(readingIndexAt(cues, 0), 0);
  assert.equal(readingIndexAt(cues, 1.99), 0);
  assert.equal(readingIndexAt(cues, 2), 1);
  assert.equal(readingIndexAt(cues, 7.9), 2);
  assert.equal(readingIndexAt(cues, 20), 2);
});

test('el audio publicado corresponde al documento compilado y a sus marcas', () => {
  const root = new JSDOM(readFileSync('dist/aurora/republica-y-guerra-civil/index.html', 'utf8')).window.document;
  const scope = root.querySelector('[data-reading-scope]');
  assert.ok(scope?.querySelector('reading-sync'));
  assert.ok(scope?.querySelector('study-reader [data-eco-tree]'));
  assert.ok(scope.querySelector('button.eco-read-primary[data-all] svg[aria-hidden="true"]'));
  assert.equal(scope.querySelector('button[data-all]').textContent.trim(), 'Leer documento');
  assert.deepEqual([...scope.querySelectorAll('[data-sleep-select] option')].map(node => node.value), ['0','5','10','15','30','60','custom']);
  assert.ok(scope.querySelector('[data-sleep-countdown]'));
  const dock = scope.querySelector('study-reader .eco-dock');
  assert.ok(dock?.querySelector('[data-stop]'));
  assert.ok(dock?.querySelector('[data-sleep-select]'));
  assert.ok(dock?.querySelector('[data-sleep-countdown]'));
  assert.ok(scope?.querySelector('study-reader [data-from]'));
  assert.ok(scope?.querySelector('study-reader [data-selected]'));
  assert.ok(scope?.querySelector('study-reader [data-loop]'));
  assert.ok(root.querySelector('[data-sync-sidebar] a[aria-current="page"][href$="/aurora/republica-y-guerra-civil/"]'));
  const index = new JSDOM(readFileSync('dist/aurora/index.html', 'utf8')).window.document;
  assert.ok(index.querySelector('[aria-label="Apuntes de Aurora"] a[href$="/aurora/republica-y-guerra-civil/"]'));
  const marks = JSON.parse(readFileSync('dist/audio/republica-y-guerra-civil/marcas.json', 'utf8'));
  const segments = readingSegments(scope.querySelector('.sl-markdown-content'));
  assert.equal(marks.length, segments.length);
  assert.deepEqual(marks.map(x => x.text), segments.map(x => x.text));
  const body = scope.querySelector('.sl-markdown-content').cloneNode(true);
  body.querySelectorAll('[aria-hidden="true"],[data-reading-ignore],.sr-only').forEach(node => node.remove());
  body.querySelectorAll('p').forEach(node => { if (/^Página [1-6] de 6$/.test(node.textContent.trim())) node.remove(); });
  const normalize = text => text.replace(/\s+/g, ' ').trim();
  assert.equal(normalize(marks.map(x => x.text).join(' ')), normalize(root.querySelector('h1#_top').textContent + ' ' + body.textContent));
  assert.ok(marks.every((cue,i) => cue.end > cue.start && (i === 0 ? cue.start === 0 : cue.start === marks[i-1].end)));
  assert.ok(readFileSync('dist/audio/republica-y-guerra-civil/narracion.mp3').length > 1000000);
  const other = readFileSync('dist/clases-astro/index.html', 'utf8');
  assert.ok(!other.includes('<reading-sync '));
});

test('Eco: el apartado 3.2 termina antes del 3.3 y conserva sus subapartados', () => {
  const document = new JSDOM('<main><h2>3.</h2><h3>3.2.</h3><p>Conservador.</p><h4>Detalle</h4><p>Contenido.</p><h3>3.3.</h3><p>Frente Popular.</p></main>').window.document;
  const root = document.querySelector('main');
  const headings = [...root.querySelectorAll('h2,h3,h4,h5,h6')];
  const heading = headings[1];
  const boundary = headings.slice(headings.indexOf(heading) + 1).find(candidate => Number(candidate.tagName.slice(1)) <= Number(heading.tagName.slice(1)));
  const range = document.createRange();
  range.setStartBefore(heading);
  range.setEndBefore(boundary);
  const segments = readingSegments(root, true);
  const indexes = [...root.querySelectorAll('.reading-fragment')].filter(part => range.intersectsNode(part)).map(part => Number(part.dataset.readingIndex));
  assert.deepEqual([...new Set(indexes)].map(index => segments[index].text), ['3.2.', 'Conservador.', 'Detalle', 'Contenido.']);
});

test('Eco: la vigilancia del límite no depende exclusivamente de la animación de pantalla', () => {
  const reader = readFileSync('src/components/navigation/StudyReader.astro', 'utf8');
  assert.match(reader, /addEventListener\('timeupdate', \(\) => audioBoundary\?\.\(\)\)/);
  assert.match(reader, /addEventListener\('ended', \(\) => audioBoundary\?\.\(\)\)/);
  assert.match(reader, /addEventListener\('visibilitychange', \(\) => audioBoundary\?\.\(\)\)/);
  assert.match(reader, /generation\+\+; pendingHeading = undefined; stopAudio\(\)/);
});

test('Aurora: cien preguntas válidas y acceso al test desde los apuntes', () => {
  const bank = JSON.parse(readFileSync('src/data/aurora/republica-quiz.json','utf8'));
  assert.equal(bank.length,100);
  assert.equal(new Set(bank.map(q=>q.id)).size,100);
  assert.equal(new Set(bank.map(q=>q.question)).size,100);
  for(const q of bank){assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert.ok(q.correct>=0&&q.correct<4);assert.ok(q.explanation&&q.section);}
  const doc = new JSDOM(readFileSync('dist/aurora/republica-y-guerra-civil/index.html','utf8')).window.document;
  const index = new JSDOM(readFileSync('dist/aurora/index.html','utf8')).window.document;
  for(const page of [doc,index]) assert.ok(page.querySelector('a.aurora-test-link[href*="preguntas-online/?doc=doc-000013"]'));
  const quiz = new JSDOM(readFileSync('dist/aurora/preguntas-online/index.html','utf8')).window.document;
  const root=quiz.querySelector('aurora-quiz');
  assert.ok(root);
  assert.equal(JSON.parse(root.dataset.sources).find(s=>s.id==='doc-000013').title,'Apuntes República y Guerra Civil.');
  for(const attr of ['data-start','data-history','data-review','data-regenerate','data-import','data-retry']) assert.ok(root.querySelector('['+attr+']'));
  assert.equal(quiz.querySelector('study-reader'),null);
});

test('Aurora: tarjetas de repaso abiertas enlazadas al documento', () => {
  const cards=JSON.parse(readFileSync('src/data/aurora/republica-flashcards.json','utf8'));
  assert.equal(cards.length,55);
  assert.equal(new Set(cards.map(c=>c.id)).size,cards.length);
  assert.ok(cards.every(c=>c.question&&c.answer&&c.section));
  assert.ok(cards.some(c=>/principales obstáculos/.test(c.question)&&/caciquismo/.test(c.answer)));
  assert.ok(cards.some(c=>/Primo de Rivera/.test(c.question)&&/1923 a 1930/.test(c.answer)));
  const quiz=new JSDOM(readFileSync('dist/aurora/preguntas-online/index.html','utf8')).window.document;
  const root=quiz.querySelector('aurora-flashcards');
  assert.ok(root);
  assert.ok(root.querySelector('[data-card-answer][hidden]'));
  assert.ok(root.querySelector('[data-card-flip][aria-expanded="false"]'));
  assert.ok(quiz.querySelector('[data-mode="cards"]'));
  const doc=new JSDOM(readFileSync('dist/aurora/republica-y-guerra-civil/index.html','utf8')).window.document;
  assert.ok(doc.querySelector('a[href*="mode=cards"]'));
});

test('Eco: los títulos conservan el rango lógico sin selección nativa y el audio se prepara antes del primer gesto', () => {
  const reader=readFileSync('src/components/navigation/StudyReader.astro','utf8');
  assert.match(reader,/chosenHeading = heading/);
  assert.match(reader,/if \(chosenHeading !== undefined\) chosenRange = sectionRange\(chosenHeading\)/);
  assert.doesNotMatch(reader,/selection\?\.addRange\(chosenRange\)/);
  assert.match(reader,/const playback = audio\.play\(\);[^\n]*\n\s*closeMenu\(\)/);
  const doc=new JSDOM(readFileSync('dist/aurora/republica-y-guerra-civil/index.html','utf8')).window.document;
  const audio=doc.querySelector('reading-sync audio');
  assert.match(audio.getAttribute('src'),/narracion\.mp3/);
  assert.equal(audio.getAttribute('preload'),'metadata');
});

test('Eco: mantener pantalla mientras lee, liberar al detener y recuperar al volver', async () => {
  const states=[]; const locks=[];
  const wake=createStudyWakeLock(async()=>{
    const lock=new EventTarget();
    lock.released=false;
    lock.release=async()=>{lock.released=true;lock.dispatchEvent(new Event('release'));};
    locks.push(lock);return lock;
  },state=>states.push(state));
  await wake.sync(true);await wake.sync(true);
  assert.equal(locks.length,1);assert.equal(states.at(-1),'active');
  await wake.sync(false);assert.equal(locks[0].released,true);assert.equal(states.at(-1),'inactive');
  await wake.sync(true);assert.equal(locks.length,2);
  await locks[1].release();assert.equal(states.at(-1),'unavailable');
  await wake.sync(true);assert.equal(locks.length,3);
  await wake.sync(false);assert.equal(locks[2].released,true);
});

test('Eco: una solicitud de pantalla tardía se libera si la lectura ya terminó', async () => {
  let resolve;const lock=new EventTarget();lock.released=false;lock.release=async()=>{lock.released=true;};
  const wake=createStudyWakeLock(()=>new Promise(r=>{resolve=r;}));
  const pending=wake.sync(true);await wake.sync(false);resolve(lock);await pending;
  assert.equal(lock.released,true);
  const states=[];await createStudyWakeLock(undefined,state=>states.push(state)).sync(true);
  assert.equal(states.at(-1),'unavailable');
});

test('Eco: la lectura completa usa el elemento de audio sin esperar las marcas y el bloqueo llega tras playing', () => {
  const reader=readFileSync('src/components/navigation/StudyReader.astro','utf8');
  assert.match(reader,/if \(mode === 'all'\) \{ playFullAudio\(\); return; \}/);
  assert.match(reader,/const playFullAudio = \(\) => \{[\s\S]*?const playback = audio\.play\(\)/);
  assert.match(reader,/addEventListener\('playing', syncWakeLock\)/);
  const sync=readFileSync('src/components/navigation/ReadingSync.astro','utf8');
  assert.match(sync,/if \(!audio\.paused && !audio\.ended\) \{ this\.dataset\.started = 'true'; tick\(\); \}/);
});
