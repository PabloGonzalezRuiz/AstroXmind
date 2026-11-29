/** Extrae el texto de un rango sin controles, notas ni etiquetas de página. */
export function studyRangeText(root, range) {
  const document = root.ownerDocument;
  const walker = document.createTreeWalker(root, 4);
  const chunks = [];
  let previousBlock = null;
  while (walker.nextNode()) {
    const node = walker.currentNode;
    const parent = node.parentElement;
    if (!parent || parent.closest('[data-reading-ignore],[aria-hidden="true"],.sr-only,details,button,script,style') || !range.intersectsNode(node)) continue;
    const block = parent.closest('p,li,h1,h2,h3,h4,h5,h6,td,th,blockquote') || parent;
    if (/^Página\s+\d+\s+de\s+\d+$/i.test(block.textContent.trim())) continue;
    const start = node === range.startContainer ? range.startOffset : 0;
    const end = node === range.endContainer ? range.endOffset : node.length;
    if (end <= start) continue;
    if (previousBlock && previousBlock !== block) chunks.push('\n');
    chunks.push(node.data.slice(start, end));
    previousBlock = block;
  }
  return chunks.join('').trim();
}

/** Siguiente fragmento, o -1 al terminar una lectura no repetitiva. */
export function nextStudyChunk(index, count, loop = false) {
  if (count < 1 || index < 0 || index >= count) return -1;
  return index + 1 < count ? index + 1 : loop ? 0 : -1;
}

/** Temporizador por hora absoluta: no pierde tiempo cuando el navegador ralentiza sus callbacks. */
export function createSleepTimer(onExpire, now = Date.now) {
  let deadline = null;
  return {
    start(minutes) {
      if (!Number.isFinite(minutes) || minutes <= 0 || minutes > 720) return false;
      deadline = now() + minutes * 60000;
      return true;
    },
    cancel() { deadline = null; },
    remaining() {
      if (deadline === null) return null;
      const seconds = Math.max(0, Math.ceil((deadline - now()) / 1000));
      if (seconds === 0) { deadline = null; onExpire(); }
      return seconds;
    }
  };
}

/** Mantiene la pantalla activa únicamente durante una reproducción visible.
 * @param {(() => Promise<WakeLockSentinel>) | undefined} request
 * @param {(state: 'inactive' | 'requesting' | 'active' | 'unavailable') => void} onState
 */
export function createStudyWakeLock(request, onState = () => {}) {
  /** @type {WakeLockSentinel | null} */
  let lock = null;
  let desired = false, pending = false;
  return {
    async sync(active) {
      desired = Boolean(active);
      if (!desired) {
        const previous = lock;
        lock = null;
        onState('inactive');
        if (previous && !previous.released) try { await previous.release(); } catch {}
        return;
      }
      if (lock && !lock.released || pending) return;
      if (!request) { onState('unavailable'); return; }
      pending = true;
      onState('requesting');
      try {
        const acquired = await request();
        if (!desired) { if (!acquired.released) await acquired.release(); return; }
        if (acquired.released) { onState('unavailable'); return; }
        lock = acquired;
        acquired.addEventListener('release', () => {
          if (lock === acquired) { lock = null; onState(desired ? 'unavailable' : 'inactive'); }
        }, { once: true });
        onState('active');
      } catch { if (desired) onState('unavailable'); }
      finally { pending = false; }
    }
  };
}
