import lottie from "lottie-web/build/player/lottie_light";
import type { AnimationItem } from "lottie-web";
import init, { compile } from "./pkg/svg2lottie_wasm.js";
import spinner from "../../fixtures/spinner.svg?raw";
import checkmark from "../../fixtures/checkmark.svg?raw";
import pulse from "../../fixtures/pulse.svg?raw";
import "./style.css";

const templates = new Map(Object.entries({ spinner, checkmark, pulse }));
const templateButtons = document.querySelectorAll<HTMLButtonElement>("[data-template]");

function element<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing playground element #${id}`);
  return node as T;
}

const source = element<HTMLTextAreaElement>("source");
const fps = element<HTMLInputElement>("fps");
let svgPreview = element<HTMLIFrameElement>("svg-preview");
const svgPlaceholder = element("svg-placeholder");
const lottiePreview = element("lottie-preview");
const lottiePlaceholder = element("lottie-placeholder");
const replay = element<HTMLButtonElement>("replay");
const copy = element<HTMLButtonElement>("copy");
const download = element<HTMLButtonElement>("download");
const status = element("status");
const error = element("error");
const compileTime = element("compile-time");
const jsonSize = element("json-size");
const encoder = new TextEncoder();

let animation: AnimationItem | null = null;
let svgReady = false;
let readinessTimer: number | undefined;
let outputJson: string | null = null;
let compilerReady = false;
let compilerError: string | null = null;
let pendingUpdate: number | undefined;
let revision = 0;

function describeError(reason: unknown): string {
  return reason instanceof Error ? reason.message : String(reason);
}

function showError(message: string): void {
  error.textContent = message;
  error.hidden = false;
}

function clearOutput(placeholder: string): void {
  window.clearTimeout(readinessTimer);
  readinessTimer = undefined;
  animation?.destroy();
  animation = null;
  outputJson = null;
  lottiePreview.replaceChildren();
  lottiePreview.hidden = true;
  lottiePlaceholder.textContent = placeholder;
  lottiePlaceholder.hidden = false;
  copy.disabled = true;
  download.disabled = true;
  compileTime.textContent = "—";
  jsonSize.textContent = "—";
  error.hidden = true;
  error.textContent = "";
}

function playLottieWhenReady(): void {
  if (svgReady && animation?.isLoaded && animation.isPaused) {
    animation.goToAndPlay(0, true);
  }
}

function markLottieReady(player: AnimationItem): void {
  if (animation !== player || !player.isLoaded) return;
  window.clearTimeout(readinessTimer);
  readinessTimer = undefined;
  lottiePlaceholder.hidden = true;
  playLottieWhenReady();
}

function updateSvgPreview(svg: string): void {
  const hasSource = svg.trim().length > 0;
  svgReady = false;
  svgPlaceholder.hidden = hasSource;
  replay.disabled = !hasSource;
  if (!hasSource) {
    svgPreview.hidden = true;
    svgPreview.removeAttribute("srcdoc");
    return;
  }

  // A fresh frame also restarts the data image's CSS animation on replay.
  const nextFrame = svgPreview.cloneNode(false) as HTMLIFrameElement;
  nextFrame.hidden = false;
  nextFrame.addEventListener("load", () => {
    if (svgPreview !== nextFrame || nextFrame.hidden) return;
    svgReady = true;
    playLottieWhenReady();
  }, { once: true });

  // The sandboxed document contains a URL-encoded image, never SVG markup.
  // SVG image mode keeps embedded CSS animation and disables active content
  // and external resources. The frame also restricts resources to inline CSS
  // for layout and the data image it displays.
  // Replace lone UTF-16 surrogates so malformed editor input cannot strand
  // the debounced update in an uncaught encodeURIComponent exception.
  const safeSvg = svg.replace(/[\uD800-\uDFFF]/g, "\uFFFD");
  const imageUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(safeSvg)}`;
  nextFrame.srcdoc = `<!doctype html>
    <meta charset="utf-8">
    <meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
    <style>
      html, body { margin: 0; width: 100%; height: 100%; overflow: hidden; }
      img { display: block; width: 100%; height: 100%; object-fit: contain; color: #a9abc1; font: 14px system-ui; }
    </style>
    <img alt="SVG preview" src="${imageUrl}">`;
  const previousFrame = svgPreview;
  svgPreview = nextFrame;
  previousFrame.replaceWith(nextFrame);
}

function renderSource(): void {
  const svg = source.value;
  updateSvgPreview(svg);
  if (!svg.trim()) {
    clearOutput("Enter SVG to compile it.");
    status.textContent = "Waiting for SVG";
    return;
  }
  if (compilerError) {
    clearOutput("Compiler unavailable.");
    status.textContent = "Compiler unavailable";
    showError(compilerError);
    return;
  }
  if (!compilerReady) return;

  let elapsed: number;
  let json: string;
  try {
    const start = performance.now();
    json = compile(svg, fps.valueAsNumber);
    elapsed = performance.now() - start;
  } catch (reason) {
    clearOutput("Resolve the compiler error to see the animation.");
    status.textContent = "Compilation failed";
    showError(describeError(reason));
    return;
  }

  try {
    lottiePreview.hidden = false;
    const player = lottie.loadAnimation({
      container: lottiePreview,
      renderer: "svg",
      animationData: JSON.parse(json),
      autoplay: false,
      loop: true,
      rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
    });
    animation = player;
    player.addEventListener("DOMLoaded", () => markLottieReady(player));
    player.addEventListener("error", () => {
      if (animation === player) renderFailed("Lottie could not render the compiled animation.");
    });
    if (player.isLoaded) {
      markLottieReady(player);
    } else {
      // lottie-light can report config errors synchronously, before the event
      // listener above is attached. Keep the export controls disabled unless
      // the player becomes loaded, while allowing normal async setup briefly.
      readinessTimer = window.setTimeout(() => {
        readinessTimer = undefined;
        if (animation === player && !player.isLoaded) {
          renderFailed("Lottie could not render the compiled animation.");
        }
      }, 1_000);
    }
  } catch (reason) {
    renderFailed(`Lottie could not render the compiled animation. ${describeError(reason)}`);
    return;
  }

  outputJson = json;
  compileTime.textContent = `${elapsed.toFixed(3)} ms`;
  jsonSize.textContent = `${(encoder.encode(json).byteLength / 1_000).toFixed(2)} KB`;
  status.textContent = "Ready";
  copy.disabled = false;
  download.disabled = false;
}

function renderFailed(message: string): void {
  clearOutput("Lottie preview unavailable.");
  status.textContent = "Preview failed";
  showError(message);
}

function scheduleUpdate(delay = 0): void {
  revision += 1;
  window.clearTimeout(pendingUpdate);
  svgPreview.hidden = true;
  svgPlaceholder.hidden = false;
  svgPlaceholder.textContent = source.value.trim() ? "Updating preview…" : "Enter SVG to preview it.";
  replay.disabled = true;
  clearOutput(compilerReady ? "Compiling SVG…" : "Loading compiler…");
  status.textContent = compilerReady ? "Compiling…" : "Loading compiler…";
  pendingUpdate = window.setTimeout(renderSource, delay);
}

function updateTemplateSelection(): void {
  for (const button of templateButtons) {
    const selected = templates.get(button.dataset.template ?? "") === source.value;
    button.setAttribute("aria-pressed", String(selected));
  }
}

for (const button of templateButtons) {
  button.addEventListener("click", () => {
    const template = templates.get(button.dataset.template ?? "");
    if (template === undefined) return;
    source.value = template;
    source.scrollTop = 0;
    source.scrollLeft = 0;
    updateTemplateSelection();
    scheduleUpdate();
  });
}

source.addEventListener("input", () => {
  updateTemplateSelection();
  scheduleUpdate(180);
});
fps.addEventListener("input", () => scheduleUpdate(180));
replay.addEventListener("click", () => {
  animation?.goToAndStop(0, true);
  updateSvgPreview(source.value);
});

copy.addEventListener("click", async () => {
  if (outputJson === null) return;
  const copiedRevision = revision;
  try {
    await navigator.clipboard.writeText(outputJson);
    if (revision === copiedRevision && outputJson !== null) {
      error.hidden = true;
      status.textContent = "JSON copied";
    }
  } catch {
    if (revision === copiedRevision && outputJson !== null) {
      showError("Could not access the clipboard. Use Download JSON to save the animation.");
    }
  }
});

download.addEventListener("click", () => {
  if (outputJson === null) return;
  const url = URL.createObjectURL(new Blob([outputJson], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "animation.json";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
});

source.value = spinner;
updateTemplateSelection();
scheduleUpdate();

async function loadCompiler(): Promise<void> {
  try {
    await init();
    compilerReady = true;
  } catch (reason) {
    compilerError = `Could not load the WebAssembly compiler. ${describeError(reason)}`;
  }
  scheduleUpdate();
}

void loadCompiler();
