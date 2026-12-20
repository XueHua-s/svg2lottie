import lottie, { type AnimationItem } from 'lottie-web/build/player/lottie_light';

function attachMotion(tile: HTMLElement, reduced: MediaQueryList, queueIdle: (start: () => void) => void) {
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

  function initPlayer() {
    if (started) return;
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

/** Keep source, downloads and prompts available even with scripting disabled. */
export function activateGallery(root: HTMLElement) {
  const tiles = root.querySelectorAll<HTMLElement>('.tile');
  const filters = root.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const idleQueue: Array<() => void> = [];
  const schedule = (fn: () => void) => {
    if (typeof window.requestIdleCallback === 'function') window.requestIdleCallback(fn, { timeout: 600 });
    else setTimeout(fn, 150);
  };
  const drain = () => {
    const next = idleQueue.shift();
    if (!next) return;
    next();
    if (idleQueue.length > 0) schedule(drain);
  };
  filters.forEach(filter => filter.addEventListener('click', () => {
    const selected = filter.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
    tiles.forEach(tile => { tile.hidden = selected !== 'all' && tile.dataset.mode !== selected; });
  }));
  tiles.forEach(tile => {
    attachClipboard(tile);
    attachMotion(tile, reduced, start => idleQueue.push(start));
  });
  if (idleQueue.length > 0) schedule(drain);
}
