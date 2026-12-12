import lottie from "lottie-web/build/player/lottie_light";
import type { AnimationItem } from "lottie-web";

// Structural groups and the viewport can survive even when the parser skipped
// every drawable element. Opacity groups put their shape layers in assets.
type Shape = { ty: string; it?: Shape[] };
type Composition = { layers?: { ty: number; shapes?: Shape[] }[]; assets?: Composition[] };

function hasPath(shape: Shape): boolean {
  return shape.ty === "sh" || !!shape.it?.some(hasPath);
}

export function hasGeometry(animation: Composition): boolean {
  return [animation, ...animation.assets ?? []].some(comp =>
    comp.layers?.some(layer => layer.ty === 4 && layer.shapes?.some(hasPath)),
  );
}

interface PreviewElements {
  frame: HTMLIFrameElement;
  sourceHint: HTMLElement;
  stage: HTMLElement;
  resultHint: HTMLElement;
  replay: HTMLButtonElement;
}

/** Each replacement owns its frame and player. Late callbacks cannot revive a stale preview. */
export function createPreview({ frame, sourceHint, stage, resultHint, replay }: PreviewElements) {
  let animation: AnimationItem | undefined;
  let svgReady = false;
  let timer: number | undefined;
  let currentSvg = "";

  function playWhenReady() {
    if (svgReady && animation?.isLoaded && animation.isPaused) {
      animation.goToAndPlay(0, true);
    }
  }

  function clearResult(hint: string) {
    window.clearTimeout(timer);
    const previous = animation;
    animation = undefined;
    previous?.destroy();
    stage.replaceChildren();
    stage.hidden = true;
    resultHint.textContent = hint;
    resultHint.hidden = false;
  }

  function reset(hasSource: boolean) {
    clearResult(hasSource ? "Compiling SVG…" : "Enter SVG to compile it.");
    frame.hidden = true;
    frame.removeAttribute("srcdoc");
    svgReady = false;
    currentSvg = "";
    sourceHint.hidden = false;
    sourceHint.textContent = hasSource ? "Updating preview…" : "Enter SVG to preview it.";
    replay.disabled = true;
  }

  function showSource(svg: string) {
    currentSvg = svg;
    svgReady = false;
    sourceHint.hidden = true;
    replay.disabled = false;
    const next = frame.cloneNode(false) as HTMLIFrameElement;
    next.hidden = false;
    next.addEventListener("load", () => {
      if (frame !== next || next.hidden) return;
      svgReady = true;
      playWhenReady();
    }, { once: true });
    next.srcdoc = imageDocument(svg);
    frame.replaceWith(next);
    frame = next;
  }

  function showResult(data: Composition, onReady: () => void, onError: (message: string) => void) {
    stage.hidden = false;
    const player = lottie.loadAnimation({
      container: stage,
      renderer: "svg",
      animationData: data,
      autoplay: false,
      loop: true,
      rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
    });
    animation = player;
    let loaded = false;
    function ready() {
      if (animation !== player || loaded || !player.isLoaded) return;
      loaded = true;
      window.clearTimeout(timer);
      resultHint.hidden = true;
      playWhenReady();
      onReady();
    }
    function failed() {
      if (animation === player) onError("Lottie could not render the compiled animation.");
    }
    player.addEventListener("DOMLoaded", ready);
    player.addEventListener("error", failed);
    // Synchronous configuration failures can precede listener registration.
    timer = window.setTimeout(() => player.isLoaded ? ready() : failed(), 1_000);
    ready();
  }

  replay.addEventListener("click", () => {
    animation?.goToAndStop(0, true);
    showSource(currentSvg);
  });
  return { reset, showSource, showResult, clearResult };
}

function imageDocument(svg: string): string {
  // The sandboxed document contains a URL-encoded image, never SVG markup.
  // SVG image mode keeps embedded CSS animation and disables active content
  // and external resources. The frame also restricts resources to inline CSS
  // for layout and the data image it displays.
  // Replace lone UTF-16 surrogates so malformed editor input cannot strand
  // the debounced update in an uncaught encodeURIComponent exception.
  const safeSvg = svg.replace(/[\uD800-\uDFFF]/gu, "\uFFFD");
  const imageUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(safeSvg)}`;
  return `<!doctype html>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
    <style>
      html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; }
      img { display: block; width: 100%; height: 100%; object-fit: contain; color: #a9abc1; font: 14px system-ui; }
    </style>
    <img alt="SVG preview" src="${imageUrl}">`;
}
