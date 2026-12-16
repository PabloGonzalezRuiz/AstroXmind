import {markdownReadingPlan} from './eco/markdown-reading.mjs';

/** El menú cuenta el mismo texto que el lector, sin notas ni controles. */
export function studyRangeText(root, range) {
  return markdownReadingPlan(root,range).map(segment=>segment.text).join('\n');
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
