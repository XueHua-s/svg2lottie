import lottie from 'lottie-web/build/player/lottie_light';

function attachMotion(tile: HTMLElement, reduced: MediaQueryList) {
  const container = tile.querySelector<HTMLElement>('.motion')!;
  const button = tile.querySelector<HTMLButtonElement>('.motion-control')!;
  const label = tile.querySelector('h2')!.textContent;
  const loop = tile.dataset.mode === 'loop';
  const player = lottie.loadAnimation({
    container, path: container.dataset.json!, renderer: 'svg', loop, autoplay: false,
  });

  let visible = false;
  let ready = false;
  let requested = loop && !reduced.matches;
  let ended = false;

  function update() {
    if (!ready) return;
    const playing = requested && visible;
    const state = playing ? 'pause' : ended ? 'replay' : 'play';
    if (playing) player.play();
    else player.pause();
    button.dataset.state = state;
    button.setAttribute('aria-label', button.dataset[state] + ' ' + label);
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting;
    update();
  });
  observer.observe(tile);

  function fail() {
    ready = false;
    observer.disconnect();
    button.hidden = true;
    tile.querySelector<HTMLElement>('.preview-failure')!.hidden = false;
    player.destroy();
  }
  player.addEventListener('data_failed', fail);
  player.addEventListener('error', fail);
  player.addEventListener('DOMLoaded', () => {
    ready = true;
    button.hidden = false;
    // Display the finished shape for one-shot drawings with a blank first frame.
    if (!loop) {
      ended = true;
      player.goToAndStop(player.totalFrames - 1, true);
    }
    update();
  });
  player.addEventListener('complete', () => {
    requested = false;
    ended = true;
    update();
  });
  button.addEventListener('click', () => {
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
  root.querySelector<HTMLElement>('[role=group]')!.hidden = false;
  filters.forEach(filter => filter.addEventListener('click', () => {
    const selected = filter.dataset.filter;
    filters.forEach(item => item.setAttribute('aria-pressed', String(item === filter)));
    tiles.forEach(tile => { tile.hidden = selected !== 'all' && tile.dataset.mode !== selected; });
  }));
  tiles.forEach(tile => {
    attachClipboard(tile);
    attachMotion(tile, reduced);
  });
}
