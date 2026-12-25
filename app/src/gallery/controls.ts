import lottie, { type AnimationItem } from 'lottie-web/build/player/lottie_light';

function attachMotion(tile: HTMLElement, reduced: MediaQueryList, queueIdle: (start: () => boolean) => void) {
  const container = tile.querySelector<HTMLElement>('.motion')!;
  const button = tile.querySelector<HTMLButtonElement>('.motion-control')!;
  const label = tile.querySelector('h2')!.textContent ?? '';
  const loop = tile.dataset.mode === 'loop';

  let player: AnimationItem | null = null;
  let visible = false;
  let ready = false;
  let requested = loop && !reduced.matches;
  let ended = false;
  let started = false;

  function update() {
    if (!ready || !player) return;
    const playing = requested && visible;
    const state = playing ? 'pause' : ended ? 'replay' : 'play';
    if (playing) player.play();
    else player.pause();
    button.dataset.state = state;
    button.setAttribute('aria-label', button.dataset[state] + ' ' + label);
  }

  function fail() {
    ready = false;
    observer.disconnect();
    button.hidden = true;
    const failure = tile.querySelector<HTMLElement>('.preview-failure')!;
    failure.textContent = failure.dataset.failure ?? '';
    failure.hidden = false;
    player?.destroy();
    player = null;
  }

  function initPlayer(): boolean {
    if (started) return false;
    started = true;
    const instance = lottie.loadAnimation({
      container, path: container.dataset.json!, renderer: 'svg', loop, autoplay: false,
    });
    player = instance;
    instance.addEventListener('data_failed', fail);
    instance.addEventListener('error', fail);
    instance.addEventListener('DOMLoaded', () => {
      ready = true;
      button.hidden = false;
      // Display the finished shape for one-shot drawings with a blank first frame.
      if (!loop) {
        ended = true;
        instance.goToAndStop(instance.totalFrames - 1, true);
      }
      update();
    });
    instance.addEventListener('complete', () => {
      requested = false;
      ended = true;
      update();
    });
    return true;
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    if (visible) initPlayer();
    update();
  }, { rootMargin: '200px' });
  observer.observe(tile);
  queueIdle(initPlayer);

  button.addEventListener('click', () => {
    if (!player) return;
    if (ended) player.goToAndStop(0, true);
    ended = false;
    requested = !requested;
    update();
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) requested = false;
    update();
  });
}

function attachClipboard(tile: HTMLElement) {
  const button = tile.querySelector<HTMLButtonElement>('.copy-prompt')!;
  const status = button.querySelector('span')!;
  const title = status.textContent;
  const prompt = tile.querySelector('details p')!.textContent!;
  let timer: number;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      status.textContent = button.dataset.done!;
    } catch {
      status.textContent = button.dataset.error!;
    }
    window.clearTimeout(timer);
    timer = window.setTimeout(() => { status.textContent = title; }, 1800);
  });
}

function bindToolbar(root: HTMLElement, tiles: NodeListOf<HTMLElement>) {
  const modeButtons = root.querySelectorAll<HTMLButtonElement>('button[data-filter]');
  const categoryButtons = root.querySelectorAll<HTMLButtonElement>('.category-bar button[data-category]');
  const searchInput = root.querySelector<HTMLInputElement>('.gallery-search');
  const clearButton = root.querySelector<HTMLButtonElement>('.search-clear');
  const backdropToggle = root.querySelector<HTMLButtonElement>('[data-backdrop-toggle]');
  const countLabel = root.querySelector<HTMLElement>('.gallery-count');
  const emptyState = root.querySelector<HTMLElement>('.gallery-empty');
  const resetButton = root.querySelector<HTMLButtonElement>('.gallery-reset');

  let activeMode = 'all';
  let activeCategory = 'all';

  function applyFilters() {
    const query = searchInput?.value.trim().toLowerCase() ?? '';
    const tokens = query ? query.split(/\s+/) : [];
    let visible = 0;
    tiles.forEach(tile => {
      const modeOk = activeMode === 'all' || tile.dataset.mode === activeMode;
      const categoryOk = activeCategory === 'all' || tile.dataset.category === activeCategory;
      const haystack = tile.dataset.search ?? '';
      const searchOk = tokens.length === 0 || tokens.every(token => haystack.includes(token));
      const match = modeOk && categoryOk && searchOk;
      tile.hidden = !match;
      if (match) visible++;
    });
    if (clearButton) clearButton.hidden = query.length === 0;
    if (emptyState) emptyState.hidden = visible > 0;
    if (countLabel?.dataset.template) {
      countLabel.textContent = countLabel.dataset.template
        .replace('{visible}', String(visible))
        .replace('{total}', String(tiles.length));
    }
  }

  modeButtons.forEach(button => button.addEventListener('click', () => {
    activeMode = button.dataset.filter ?? 'all';
    modeButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    applyFilters();
  }));

  categoryButtons.forEach(button => button.addEventListener('click', () => {
    activeCategory = button.dataset.category ?? 'all';
    categoryButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    applyFilters();
  }));

  searchInput?.addEventListener('input', applyFilters);
  clearButton?.addEventListener('click', () => {
    if (!searchInput) return;
    searchInput.value = '';
    searchInput.focus();
    applyFilters();
  });

  resetButton?.addEventListener('click', () => {
    activeMode = 'all';
    activeCategory = 'all';
    if (searchInput) searchInput.value = '';
    modeButtons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.filter === 'all')));
    categoryButtons.forEach(item => item.setAttribute('aria-pressed', String(item.dataset.category === 'all')));
    applyFilters();
  });

  backdropToggle?.addEventListener('click', () => {
    const dark = root.dataset.backdrop !== 'dark';
    root.dataset.backdrop = dark ? 'dark' : 'light';
    backdropToggle.setAttribute('aria-pressed', String(dark));
    const label = backdropToggle.querySelector('span');
    if (label) label.textContent = (dark ? backdropToggle.dataset.light : backdropToggle.dataset.dark) ?? '';
  });
}

/** Keep source, downloads and prompts available even with scripting disabled. */
export function activateGallery(root: HTMLElement) {
  const tiles = root.querySelectorAll<HTMLElement>('.tile');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const idleQueue: Array<() => boolean> = [];
  const schedule = (fn: () => void) => {
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(fn, { timeout: 60 });
    else setTimeout(fn, 10);
  };
  const drain = () => {
    let mounted = 0;
    while (mounted < 10 && idleQueue.length > 0) {
      if (idleQueue.shift()?.()) mounted++;
    }
    if (idleQueue.length > 0) schedule(drain);
  };
  bindToolbar(root, tiles);
  tiles.forEach(tile => {
    attachClipboard(tile);
    attachMotion(tile, reduced, start => idleQueue.push(start));
  });
  if (idleQueue.length > 0) schedule(drain);
}
