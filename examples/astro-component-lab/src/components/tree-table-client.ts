import {installTreeAppearance} from './tree-appearance.mjs';
import {piperWorkerUrl} from '../../../../src/lib/eco/piper-player.mjs';
import {applyPageModeTemplates} from './page-mode.mjs';
import {installTreeTableReading} from '../../../../src/lib/eco/tree-table-reading.mjs';
interface TreeReadingState { folded: string[]; x: number; y: number }
class AstroXmindTreeTable extends HTMLElement {
  captureReadingState?: () => TreeReadingState;
  restoreReadingState?: (state: TreeReadingState) => void;
  private activeReadingKey?: string;
  setReadingTarget(key: string | null) { this.activeReadingKey = key ?? undefined; if(key) this.revealReadingKey?.(key); }
  private revealReadingKey?: (key: string) => HTMLElement | null;
  revealNode(key: string): HTMLElement | null { return this.revealReadingKey?.(key) ?? null; }
  private findAndReveal?: (id: string) => HTMLElement | null;
  revealTarget(id: string): HTMLElement | null { return this.findAndReveal?.(id) ?? null; }
  private floatingCleanup?: () => void;
  private floatingReconnect?: () => void;
  private readingCleanup?: () => void;
  disconnectedCallback() { this.readingCleanup?.(); this.readingCleanup = undefined; this.floatingCleanup?.(); }
  connectedCallback() {
    if (this.dataset.ready) {
      installTreeAppearance(this); this.floatingReconnect?.();
      const frame = this.querySelector<HTMLElement>('.tree-table-frame');
      if (frame && !this.readingCleanup) this.readingCleanup = installTreeTableReading(this,frame,piperWorkerUrl(import.meta.env.BASE_URL));
      return;
    }
    this.dataset.ready = 'true';
    const frame = this.querySelector<HTMLElement>('.tree-table-frame')!;
    installTreeAppearance(this);
    const fullscreenButton = this.querySelector<HTMLButtonElement>('.tree-fullscreen')!;
    let previousOverflow = '';
    let previousFocus: HTMLElement | null = null;
    let pendingFullscreen = false;
    const isFullscreen = () => document.fullscreenElement === frame || frame.classList.contains('is-fullscreen');
    const updateFullscreen = () => {
      const active = isFullscreen();
      const label = active ? 'Salir de pantalla completa (Escape)' : 'Ver tabla a pantalla completa';
      fullscreenButton.setAttribute('aria-pressed', String(active));
      fullscreenButton.setAttribute('aria-label', label);
      fullscreenButton.title = label;
      if (active) fullscreenButton.focus({ preventScroll: true });
      else if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    };
    const exitFallback = () => {
      frame.classList.remove('is-fullscreen');
      frame.removeAttribute('role');
      frame.removeAttribute('aria-modal');
      frame.removeAttribute('aria-label');
      document.body.style.overflow = previousOverflow;
      updateFullscreen();
    };
    fullscreenButton.hidden = false;
    fullscreenButton.addEventListener('click', async () => {
      if (pendingFullscreen) return;
      pendingFullscreen = true;
      try {
        if (frame.classList.contains('is-fullscreen')) { exitFallback(); return; }
        if (document.fullscreenElement === frame) { await document.exitFullscreen(); return; }
        previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : fullscreenButton;
        if (document.fullscreenEnabled && frame.requestFullscreen) {
          try { await frame.requestFullscreen(); updateFullscreen(); return; }
          catch { /* Browser policy may reject fullscreen; expand within the viewport instead. */ }
        }
        previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        frame.classList.add('is-fullscreen');
        frame.setAttribute('role', 'dialog');
        frame.setAttribute('aria-modal', 'true');
        frame.setAttribute('aria-label', 'Tabla a pantalla completa');
        updateFullscreen();
      } finally { pendingFullscreen = false; }
    });
    frame.addEventListener('fullscreenchange', updateFullscreen);
    frame.addEventListener('keydown', (event) => {
      if (!frame.classList.contains('is-fullscreen')) return;
      if (event.key === 'Escape') { event.preventDefault(); exitFallback(); }
      if (event.key === 'Tab') {
        const focusable = Array.from(frame.querySelectorAll<HTMLElement>('button:not([hidden]):not(:disabled), select:not(:disabled), input:not(:disabled), a[href], [tabindex="0"]'))
          .filter(element => !element.closest('[hidden]'));
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    });
    const body = this.querySelector('tbody')!;
    const cells = Array.from(body.querySelectorAll<HTMLTableCellElement>('td[data-tree-key]'));
    const numbers = new Map(Array.from(body.querySelectorAll<HTMLTableCellElement>('td[data-tree-number-for]')).map(cell => [cell.dataset.treeNumberFor!,cell]));
    const numberedLevels = new Set(cells.filter(cell => numbers.has(cell.dataset.treeKey!)).map(cell => Number(cell.dataset.treeLevel)));
    const widthAt = (level: number) => numberedLevels.has(level) ? 2 : 1;
    const children = new Map<string, HTMLTableCellElement[]>();
    const toggleAll = this.querySelector<HTMLButtonElement>('.tree-toggle-all')!;
    const foldableKeys = cells.filter(cell => cell.querySelector('.tree-toggle')).map(cell => cell.dataset.treeKey!);
    const collapsed = new Set(cells.filter(cell => cell.dataset.treeFolded === 'true').map(cell => cell.dataset.treeKey!));
    let depth = 0;
    for (const cell of cells) {
      const parent = cell.dataset.treeParent!;
      let siblings = children.get(parent);
      if (!siblings) {
        siblings = [];
        children.set(parent, siblings);
      }
      siblings.push(cell);
      depth = Math.max(depth, Number(cell.dataset.treeLevel) + 1);
    }
    const byKey = new Map(cells.map(cell=>[cell.dataset.treeKey!,cell]));
    const hidesChild = (parent: HTMLTableCellElement, child: HTMLTableCellElement) => parent.dataset.treeFoldMode !== 'numbered' || child.dataset.treeEnumerated === 'true';
    const hidesReading = (key:string) => {
      let child = this.activeReadingKey ? byKey.get(this.activeReadingKey) : undefined;
      const seen = new Set<string>();
      while (child?.dataset.treeParent && !seen.has(child.dataset.treeKey!)) {
        seen.add(child.dataset.treeKey!);
        const parent = byKey.get(child.dataset.treeParent);
        if (!parent) break;
        if(parent.dataset.treeKey === key) return hidesChild(parent,child);
        child=parent;
      }
      return false;
    };
    const allCollapsed = () => foldableKeys.every(key => collapsed.has(key));
    const syncToggleAll = () => {
      const expand = allCollapsed();
      const label = expand ? 'Desplegar todo' : 'Plegar todo';
      toggleAll.setAttribute('aria-label', label);
      toggleAll.title = label;
      toggleAll.querySelector('span')!.textContent = expand ? '+' : '−';
    };
    // Sticky offsets are constrained to the cell, including within horizontal
    // overflow containers where CSS position:sticky alone cannot follow the page.
    let floatingFrame = 0;
    let floatingCheck = 0;
    const reported = new Set<string>();
    const geometryWarning = (code: string) => {
      if (reported.has(code)) return;
      reported.add(code);
      window.dispatchEvent(new CustomEvent('astroxmind:component-diagnostic', { detail: { phase: 'treetable.geometry', code } }));
    };
    const updateFloating = () => {
      if (floatingFrame) cancelAnimationFrame(floatingFrame);
      floatingFrame = 0;
      if (!this.hasAttribute('data-tree-floating')) return;
      const scroll = this.querySelector<HTMLElement>('.tree-table-scroll')!;
      // Measure real scrollports and fixed/sticky headers in CSS pixels.
      // Custom properties may use rem/calc and must not be parsed as px.
      let boundary = 0;
      for (let ancestor: HTMLElement | null = scroll; ancestor; ancestor = ancestor.parentElement) {
        const style = getComputedStyle(ancestor);
        if (/(auto|scroll|hidden|clip)/.test(style.overflowY || style.overflow)) {
          boundary = Math.max(boundary, ancestor.getBoundingClientRect().top + ancestor.clientTop);
        }
        if (ancestor === frame && isFullscreen()) break;
      }
      if (!isFullscreen()) {
        boundary = Math.max(boundary, window.visualViewport?.offsetTop ?? 0);
        // Starlight's custom element is only a host: its fixed nav is out of
        // flow, so the host can have zero height even when the bar is visible.
        // Measure the rendered nav itself, including our source-tree variant.
        // Visibility, not a hardcoded viewport breakpoint, decides coverage.
        const bars = document.querySelectorAll<HTMLElement>('header.header, mobile-starlight-toc > nav, [data-ax-mobile-index-host] > nav, nav.source-mobile-tree');
        for (const bar of bars) {
          const box = bar.getBoundingClientRect();
          const style = getComputedStyle(bar);
          if (box.height > 0 && box.bottom > 0 && style.visibility !== 'hidden' && style.display !== 'none') {
            boundary = Math.max(boundary, box.bottom);
          }
        }
      }
      const top = Math.max(boundary, scroll.getBoundingClientRect().top + scroll.clientTop) + 4;
      window.clearTimeout(floatingCheck);
      if (!Number.isFinite(top)) { geometryWarning('FLOAT_INVALID_GEOMETRY'); return; }
      for (const item of this.querySelectorAll<HTMLElement>('.tree-sticky')) {
        const cell = item.closest('td')!;
        const box = cell.getBoundingClientRect();
        const style = getComputedStyle(cell);
        const previous = parseFloat(item.style.getPropertyValue('--tree-sticky-offset')) || 0;
        // The layout offset is not affected by the previous transform. During
        // asynchronous touch scrolling the compositor can report a stale
        // transformed rect, so do not feed it back into the next translation.
        const itemBox = item.getBoundingClientRect();
        const naturalTop = item.offsetParent === cell ? box.top + cell.clientTop + item.offsetTop : itemBox.top - previous;
        const end = box.bottom - (parseFloat(style.paddingBottom)||0) - (parseFloat(style.borderBottomWidth)||0);
        const max = Math.max(0,end - naturalTop - itemBox.height);
        if (![max, naturalTop, itemBox.height].every(Number.isFinite)) { geometryWarning('FLOAT_INVALID_GEOMETRY'); continue; }
        item.style.setProperty('--tree-sticky-offset',Math.min(max,Math.max(0,top-naturalTop))+'px');
      }
      // Observe after scrolling settles, not during asynchronous compositor
      // updates. Only warn if a visible cell has room for its entire label.
      floatingCheck = window.setTimeout(() => {
        if (!this.isConnected || isFullscreen()) return;
        for (const item of this.querySelectorAll<HTMLElement>('.tree-sticky')) {
          const cell = item.closest('td'); if (!cell) continue;
          const box=cell.getBoundingClientRect(), label=item.getBoundingClientRect();
          if (label.height > 0 && label.width > 0 && label.right > 0 && label.left < window.innerWidth && box.top < top - 4 && box.bottom >= top + label.height + 4 && label.top < top - 4) {
            geometryWarning('FLOAT_POTENTIAL_OVERLAP'); break;
          }
        }
      }, 180);
    };
    const scheduleFloating = () => {
      if (!floatingFrame && this.hasAttribute('data-tree-floating')) floatingFrame = requestAnimationFrame(updateFloating);
    };
    const redraw = () => {
      const rows: HTMLTableCellElement[][] = [];
      const place = (cell: HTMLTableCellElement, firstRow: number): number => {
        const key = cell.dataset.treeKey!;
        const descendants = (children.get(key) ?? []).filter(child => !collapsed.has(key) || !hidesChild(cell,child));
        if (cell.dataset.treeHeader === 'true') {
          (rows[firstRow] ??= []).push(cell);
          cell.rowSpan = 1;
          cell.colSpan = Array.from({length:Math.max(1,depth-1)},(_,i)=>widthAt(i+1)).reduce((sum,w)=>sum+w,0);
          let span = 1;
          for (const child of descendants) span += place(child, firstRow + span);
          return span;
        }
        const number = numbers.get(key);
        if (number) (rows[firstRow] ??= []).push(number);
        (rows[firstRow] ??= []).push(cell);
        let span = 0;
        for (const child of descendants) span += place(child, firstRow + span);
        span = Math.max(1, span);
        cell.rowSpan = span;
        const level = Number(cell.dataset.treeLevel);
        const logicalWidth = descendants.length ? 1 : depth - level;
        cell.colSpan = Array.from({length:logicalWidth}, (_,i)=>widthAt(level+i)).reduce((sum,w)=>sum+w,0) - Number(Boolean(number));
        if (number) number.rowSpan = span;
        return span;
      };
      let row = 0;
      for (const root of children.get('') ?? []) row += place(root, row);
      body.replaceChildren(...rows.map(cells => {
        const tr = document.createElement('tr');
        tr.append(...cells);
        return tr;
      }));
      syncToggleAll();
      scheduleFloating();
    };
    const scroller = this.querySelector<HTMLElement>('.tree-table-scroll')!;
    const syncToggle = (cell: HTMLTableCellElement) => {
      const button = cell.querySelector<HTMLButtonElement>('.tree-toggle');
      if (!button) return;
      const expanded = !collapsed.has(cell.dataset.treeKey!);
      button.setAttribute('aria-expanded', String(expanded));
      const kind = cell.dataset.treeFoldMode === 'numbered' ? 'enumeración' : 'rama';
      button.setAttribute('aria-label', (expanded ? 'Plegar ' : 'Desplegar ')+kind);
      button.querySelector('span')!.textContent = this.dataset.treeProfile === 'study' ? (expanded ? '⌄' : '›') : (expanded ? '−' : '+');
      const summary=cell.querySelector<HTMLElement>('.tree-fold-summary');
      if(summary){summary.hidden=expanded;summary.textContent='… ('+(cell.dataset.treeHiddenCount ?? '0')+')';}
    };
    this.captureReadingState = () => ({ folded: [...collapsed], x: scroller.scrollLeft, y: scroller.scrollTop });
    this.restoreReadingState = ({ folded, x, y }) => {
      collapsed.clear();
      const foldedKeys = new Set(folded);
      for (const cell of cells) {
        if (foldedKeys.has(cell.dataset.treeKey!) && foldableKeys.includes(cell.dataset.treeKey!) && !hidesReading(cell.dataset.treeKey!)) collapsed.add(cell.dataset.treeKey!);
        syncToggle(cell);
      }
      redraw();
      scroller.scrollLeft = x;
      scroller.scrollTop = y;
    };
    for (const cell of cells) {
      const button = cell.querySelector<HTMLButtonElement>('.tree-toggle');
      if (!button) continue;
      button.hidden = false;
      syncToggle(cell);
      button.addEventListener('click', () => {
        const key = cell.dataset.treeKey!;
        if (!collapsed.has(key) && hidesReading(key)) return;
        const study = this.dataset.treeProfile === 'study';
        const anchor = button.getBoundingClientRect().top;
        if (collapsed.has(key)) collapsed.delete(key); else collapsed.add(key);
        syncToggle(cell);
        const hadFocus = document.activeElement === button;
        redraw();
        if (study) {
          updateFloating();
          const delta = button.getBoundingClientRect().top-anchor;
          if (Math.abs(delta)>1) {
            if(isFullscreen()) scroller.scrollTop += delta;
            else window.scrollBy({top:delta,behavior:'instant'});
            updateFloating();
          }
        }
        if (hadFocus) button.focus({ preventScroll: true });
      });
    }
    if (foldableKeys.length) {
      toggleAll.hidden = false;
      syncToggleAll();
      toggleAll.addEventListener('click', () => {
        this.restoreReadingState?.({
          folded: allCollapsed() ? [] : foldableKeys,
          x: scroller.scrollLeft,
          y: scroller.scrollTop,
        });
      });
    }
    this.revealReadingKey = (key) => {
      const target = byKey.get(key);
      if(!target) return null;
      let child=target;
      let changed=false;
      while(child.dataset.treeParent) {
        const parent=byKey.get(child.dataset.treeParent);
        if(!parent) break;
        if(hidesChild(parent,child) && collapsed.delete(parent.dataset.treeKey!)){syncToggle(parent);changed=true;}
        child=parent;
      }
      if(changed) redraw();
      return target;
    };
    this.findAndReveal = (id) => {
      // Folded cells are detached from the DOM but remain in this instance's map.
      let target: HTMLElement | undefined;
      const cell = cells.find(candidate => {
        target = candidate.id === id ? candidate : Array.from(candidate.querySelectorAll<HTMLElement>('[id]'))
          .find(element => element.id === id);
        return target !== undefined;
      });
      if (!cell) return null;
      this.revealReadingKey?.(cell.dataset.treeKey!);
      return target ?? null;
    };
    if (this.hasAttribute('data-tree-floating')) {
      const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(scheduleFloating);
      const viewport = window.visualViewport;
      const scrollports = new Set<HTMLElement>();
      // Mobile browser chrome can change the visible viewport independently
      // of document scrolling or layout viewport resizing.
      this.floatingCleanup = () => {
        window.clearTimeout(floatingCheck);
        observer?.disconnect();
        for (const port of scrollports) port.removeEventListener('scroll',scheduleFloating);
        scrollports.clear();
        window.removeEventListener('scroll',scheduleFloating,true);
        window.removeEventListener('resize',scheduleFloating);
        viewport?.removeEventListener('scroll',scheduleFloating);
        viewport?.removeEventListener('resize',scheduleFloating);
        frame.removeEventListener('fullscreenchange',scheduleFloating);
        if(floatingFrame) cancelAnimationFrame(floatingFrame);
        floatingFrame=0;
      };
      this.floatingReconnect = () => {
        observer?.observe(frame);
        // Listen directly to nested scrollers as well as window capture.
        // A preview can change from a bounded scrollport to page scrolling
        // at a responsive breakpoint; retain its listener in either mode.
        for (let port: HTMLElement | null = scroller; port; port = port.parentElement) {
          const style = getComputedStyle(port);
          if (port === scroller || port.hasAttribute('data-editor-result') || /(auto|scroll|hidden|clip)/.test(style.overflowY || style.overflow)) {
            scrollports.add(port);
            port.addEventListener('scroll',scheduleFloating,{passive:true});
            observer?.observe(port);
          }
        }
        for (const bar of document.querySelectorAll<HTMLElement>('header.header, mobile-starlight-toc > nav, [data-ax-mobile-index-host] > nav, nav.source-mobile-tree')) observer?.observe(bar);
        window.addEventListener('scroll',scheduleFloating,{passive:true,capture:true});
        window.addEventListener('resize',scheduleFloating,{passive:true});
        viewport?.addEventListener('scroll',scheduleFloating,{passive:true});
        viewport?.addEventListener('resize',scheduleFloating,{passive:true});
        frame.addEventListener('fullscreenchange',scheduleFloating);
        scheduleFloating();
      };
      this.floatingReconnect();
    }
    if (collapsed.size) redraw();
    this.readingCleanup = installTreeTableReading(this,frame,piperWorkerUrl(import.meta.env.BASE_URL));
  }
}
applyPageModeTemplates(document);
if (!customElements.get('astro-xmind-tree-table')) customElements.define('astro-xmind-tree-table', AstroXmindTreeTable);


