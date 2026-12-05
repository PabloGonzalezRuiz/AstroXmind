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
  private bodyCleanup?: () => void;
  private floatingCleanup?: () => void;
  private floatingReconnect?: () => void;
  disconnectedCallback() { this.floatingCleanup?.(); }
  connectedCallback() {
    if (this.dataset.ready) { this.floatingReconnect?.(); return; }
    this.dataset.ready = 'true';
    const frame = this.querySelector<HTMLElement>('.tree-table-frame')!;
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
        const focusable = Array.from(frame.querySelectorAll<HTMLElement>('button:not([hidden]), a[href], [tabindex="0"]'))
          .filter(element => !element.closest('[hidden]'));
        const first = focusable[0], last = focusable.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    });
    const scroller = this.querySelector<HTMLElement>('.tree-table-scroll')!;
    const studyButton = this.querySelector<HTMLButtonElement>('.tree-study');
    const alternate = this.querySelector<HTMLTemplateElement>('template[data-tree-alternate]');
    const syncStudy = () => {
      if (!studyButton) return;
      const active = this.dataset.treeProfile === 'study';
      studyButton.setAttribute('aria-pressed',String(active));
      studyButton.title = active ? 'Volver al modo clásico' : 'Activar modo estudio';
      studyButton.setAttribute('aria-label',studyButton.title);
    };
    if(studyButton && alternate) {
      studyButton.hidden=false;
      syncStudy();
      studyButton.addEventListener('click',()=>{
        const state=this.captureReadingState?.();
        const previousProfile=this.dataset.treeProfile === 'study' ? 'study':'classic';
        const previousFloating=this.dataset.treeFloating === 'true';
        const previousLayout=this.dataset.numberingLayout === 'separate' ? 'separate':'inline';
        const nextProfile=alternate.dataset.treeAlternate!;
        const nextFloating=alternate.dataset.treeFloating === 'true';
        const nextLayout=alternate.dataset.numberingLayout!;
        const body=this.querySelector('tbody')!;
        // Snapshot all cells (including detached folded cells), not only visible rows.
        const oldRows=this.fullProjection?.();
        const nextBody=alternate.content.querySelector('tbody');
        if(!oldRows || !nextBody) return;
        const anchor = [...body.querySelectorAll<HTMLElement>('td[data-tree-key]')].find(cell=>cell.getBoundingClientRect().bottom>Math.max(0,scroller.getBoundingClientRect().top));
        const anchorKey=anchor?.dataset.treeKey;
        const anchorTop=anchor?.getBoundingClientRect().top;
        const highlighted=[...body.querySelectorAll<HTMLElement>('.editor-source-highlight[data-tree-key]')].map(cell=>cell.dataset.treeKey);
        this.bodyCleanup?.();
        this.floatingCleanup?.();
        // Keep frame, scrollport, fullscreen and action buttons alive.
        // The build annotates citations only in the active projection. Carry
        // their stable identities to the alternate projection before mounting.
        const oldCells=new Map(oldRows.flatMap(row=>Array.from(row.querySelectorAll<HTMLTableCellElement>('td[data-tree-key]'))).map(cell=>[cell.dataset.treeKey,cell]));
        for(const cell of nextBody.querySelectorAll<HTMLTableCellElement>('td[data-tree-key]')) {
          const old=oldCells.get(cell.dataset.treeKey);
          if(!old) continue;
          const oldLinks=Array.from(old.querySelectorAll<HTMLAnchorElement>('a[data-doc-reference]'));
          const newLinks=Array.from(cell.querySelectorAll<HTMLAnchorElement>('a[data-doc-reference]'));
          if(oldLinks.length===newLinks.length) oldLinks.forEach((link,i)=>{if(link.id&&link.dataset.docReference===newLinks[i].dataset.docReference)newLinks[i].id=link.id;});
        }
        body.replaceChildren(...Array.from(nextBody.children));
        nextBody.replaceChildren(...oldRows);
        alternate.dataset.treeAlternate=previousProfile;
        alternate.dataset.treeFloating=String(previousFloating);
        alternate.dataset.numberingLayout=previousLayout;
        if(nextProfile==='study') this.dataset.treeProfile='study'; else delete this.dataset.treeProfile;
        if(nextFloating) this.dataset.treeFloating='true'; else delete this.dataset.treeFloating;
        if(nextLayout==='separate') this.dataset.numberingLayout='separate'; else delete this.dataset.numberingLayout;
        this.initializeBody(frame,isFullscreen);
        if(state) this.restoreReadingState?.(state);
        if(this.activeReadingKey) this.revealReadingKey?.(this.activeReadingKey);
        for(const cell of body.querySelectorAll<HTMLElement>('td[data-tree-key]')) if(highlighted.includes(cell.dataset.treeKey)) cell.classList.add('editor-source-highlight');
        const nextAnchor=anchorKey===undefined?undefined:body.querySelector<HTMLElement>(`[data-tree-key="${anchorKey}"]`);
        if(nextAnchor && anchorTop!==undefined) {
          const delta=nextAnchor.getBoundingClientRect().top-anchorTop;
          if(Math.abs(delta)>1) {
            if(isFullscreen()) scroller.scrollTop+=delta;
            else window.scrollBy({top:delta,behavior:'instant'});
          }
        }
        syncStudy();
        studyButton.focus({preventScroll:true});
      });
    }
    this.initializeBody(frame,isFullscreen);
  }
  private fullProjection?: () => HTMLTableRowElement[];
  private initializeBody(frame: HTMLElement,isFullscreen:()=>boolean) {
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
        for (const header of document.querySelectorAll<HTMLElement>('header.header, .mobile-starlight-toc, mobile-starlight-toc')) {
          const box = header.getBoundingClientRect();
          if (box.height > 0 && box.top <= boundary + 2 && box.bottom > boundary) boundary = box.bottom;
        }
      }
      const top = Math.max(boundary, scroll.getBoundingClientRect().top + scroll.clientTop) + 4;
      for (const item of this.querySelectorAll<HTMLElement>('.tree-sticky')) {
        const cell = item.closest('td')!;
        const box = cell.getBoundingClientRect();
        const style = getComputedStyle(cell);
        const previous = parseFloat(item.style.getPropertyValue('--tree-sticky-offset')) || 0;
        const naturalTop = item.getBoundingClientRect().top - previous;
        const end = box.bottom - (parseFloat(style.paddingBottom)||0) - (parseFloat(style.borderBottomWidth)||0);
        const max = Math.max(0,end - naturalTop - item.getBoundingClientRect().height);
        item.style.setProperty('--tree-sticky-offset',Math.min(max,Math.max(0,top-naturalTop))+'px');
      }
    };
    const scheduleFloating = () => {
      if (!floatingFrame && this.hasAttribute('data-tree-floating')) floatingFrame = requestAnimationFrame(updateFloating);
    };
    const redraw = (forceExpanded = false) => {
      const rows: HTMLTableCellElement[][] = [];
      const place = (cell: HTMLTableCellElement, firstRow: number): number => {
        const key = cell.dataset.treeKey!;
        const descendants = (children.get(key) ?? []).filter(child => forceExpanded || !collapsed.has(key) || !hidesChild(cell,child));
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
    this.fullProjection = () => { redraw(true); return [...body.rows]; };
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
    const handlers = new AbortController();
    this.bodyCleanup = () => handlers.abort();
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
      },{signal:handlers.signal});
    }
    toggleAll.hidden = !foldableKeys.length;
    if (foldableKeys.length) {
      syncToggleAll();
      toggleAll.addEventListener('click', () => {
        this.restoreReadingState?.({
          folded: allCollapsed() ? [] : foldableKeys,
          x: scroller.scrollLeft,
          y: scroller.scrollTop,
        });
      },{signal:handlers.signal});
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
    this.floatingCleanup=undefined;
    this.floatingReconnect=undefined;
    if (this.hasAttribute('data-tree-floating')) {
      const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(scheduleFloating);
      observer?.observe(frame);
      observer?.observe(scroller);
      window.addEventListener('scroll', scheduleFloating, {passive:true,capture:true});
      window.addEventListener('resize', scheduleFloating, {passive:true});
      frame.addEventListener('fullscreenchange', scheduleFloating);
      this.floatingCleanup = () => { observer?.disconnect(); window.removeEventListener('scroll',scheduleFloating,true); window.removeEventListener('resize',scheduleFloating); frame.removeEventListener('fullscreenchange',scheduleFloating); if(floatingFrame) cancelAnimationFrame(floatingFrame); floatingFrame=0; };
      this.floatingReconnect = () => { observer?.observe(frame); observer?.observe(scroller); window.addEventListener('scroll',scheduleFloating,{passive:true,capture:true}); window.addEventListener('resize',scheduleFloating,{passive:true}); frame.addEventListener('fullscreenchange',scheduleFloating); scheduleFloating(); };
      scheduleFloating();
    }
    if (collapsed.size) redraw();
  }
}
if (!customElements.get('astro-xmind-tree-table')) customElements.define('astro-xmind-tree-table', AstroXmindTreeTable);
