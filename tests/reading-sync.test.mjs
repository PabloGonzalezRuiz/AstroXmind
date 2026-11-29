import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { readingSegments, readingIndexAt, spokenReadingText } from '../src/lib/reading-sync.mjs';
import { studyRangeText, nextStudyChunk, createSleepTimer } from '../src/lib/study-reader.mjs';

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
  assert.ok(scope?.querySelector('study-reader [data-select-section][hidden]'));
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
  assert.doesNotMatch(body.textContent, /Página\s+\d+\s+de\s+\d+/);
  assert.equal(body.querySelector('hr'), null);
  assert.match(body.textContent, /general\s+Berenguer/);
  assert.match(body.textContent, /Europa\.\s+Se convirtió en símbolo/);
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


test('Eco: pulsación larga prepara selección sin arrancar audio; el segundo gesto muestra el menú común', () => {
  const reader = readFileSync('src/components/navigation/StudyReader.astro','utf8');
  assert.match(reader, /held = true; offerSection\(heading \?\? null, link\)/);
  const offer = reader.slice(reader.indexOf('const offerSection'),reader.indexOf("selectSectionButton.addEventListener('click'"));
  assert.match(offer,/selectSectionButton.hidden = false/);
  assert.match(offer,/readingActions.forEach\(button => button.hidden = true\)/);
  assert.doesNotMatch(offer,/speakPiper|audio\.play|seekHeading/);
  assert.match(reader,/chooseSection\(heading, target\)/);
  assert.match(reader,/chosenRange = sectionRange\(heading\)/);
  assert.match(reader,/classList.add\('eco-section-selected'\)/);
});


test('Eco: bucle inicia desde gesto directo de audio y conserva menú si falla', () => {
  const reader = readFileSync('src/components/navigation/StudyReader.astro','utf8');
  const loop = reader.slice(reader.indexOf('const startSelectedLoop'),reader.indexOf('const speakPiper'));
  assert.match(loop,/const playback = audio\.play\(\)/);
  assert.match(loop,/loadedmetadata/);
  assert.match(loop,/if \(run !== generation\)/);
  assert.ok(loop.indexOf('const playback = audio.play()') < loop.indexOf('closeMenu()'));
  assert.doesNotMatch(loop,/speechSynthesis\.cancel\(\)/);
  assert.match(loop,/catch\(failed\)/);
  assert.match(reader,/if \(loop\) \{ startSelectedLoop\(cues\[from\]\.start, cues\[to\]\.end\); return; \}/);
});


test('Aurora: Siguiente precede la corrección y cada pregunta tiene una cita literal en su apartado', () => {
  const bank=JSON.parse(readFileSync('src/data/aurora/republica-quiz.json','utf8'));
  const document=new JSDOM(readFileSync('dist/aurora/preguntas-online/index.html','utf8')).window.document;
  const quiz=document.querySelector('aurora-quiz');
  const source=JSON.parse(quiz.dataset.sources).find(s=>s.id==='doc-000013').text;
  const headings=[...source.matchAll(/^#{1,6}[ \t]+(\d+(?:\.\d+)*)\.?[ \t]+(.+?)[ \t]*$/gm)];
  const norm=s=>s.replace(/\s+/g,' ').trim();
  for(const q of bank){
    const i=headings.findIndex(h=>h[1]===q.section);
    assert.ok(i>=0,q.id);
    const section=source.slice(headings[i].index+headings[i][0].length,headings[i+1]?.index??source.length);
    assert.ok(q.sourceExcerpt && norm(section).includes(norm(q.sourceExcerpt)),q.id);
  }
  const next=quiz.querySelector('[data-next]');
  const feedback=quiz.querySelector('[data-feedback]');
  assert.ok(next.compareDocumentPosition(feedback)&4);
  assert.ok(next.hidden && feedback.hidden);
  const details=feedback.querySelector('details[data-source]');
  assert.ok(details && !details.open);
  assert.ok(details.querySelector('summary') && details.querySelector('blockquote[data-source-excerpt]'));
  assert.equal(details.querySelector('a'),null);
});
