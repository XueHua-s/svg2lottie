import { describeWarnings } from "../../shared/warnings";
import init, { compileWithDiagnostics } from "svg2lottie-local";
import { createPreview } from "./preview";
import { hasGeometry } from "../../shared/geometry";
import icon from "../../docs/assets/icon.svg?raw";
import spinner from "../../fixtures/spinner.svg?raw";
import checkmark from "../../fixtures/checkmark.svg?raw";
import pulse from "../../fixtures/pulse.svg?raw";
import "./style.css";

const templates = new Map(Object.entries({ spinner, checkmark, pulse, icon }));
const templateButtons = document.querySelectorAll<HTMLButtonElement>("[data-template]");

function element<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing playground element #${id}`);
  return node as T;
}

const source = element<HTMLTextAreaElement>("source");
const fps = element<HTMLInputElement>("fps");
const preview = createPreview({
  frame: element("svg-preview"),
  sourceHint: element("svg-placeholder"),
  stage: element("lottie-preview"),
  resultHint: element("lottie-placeholder"),
  replay: element("replay"),
});
const copy = element<HTMLButtonElement>("copy");
const download = element<HTMLButtonElement>("download");
const status = element("status");
const error = element("error");
const warning = element("warning");
const compileTime = element("compile-time");
const jsonSize = element("json-size");
const encoder = new TextEncoder();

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
  preview.clearResult(placeholder);
  resetExport();
}

function resetExport(): void {
  outputJson = null;
  copy.disabled = true;
  download.disabled = true;
  compileTime.textContent = "—";
  jsonSize.textContent = "—";
  error.hidden = true;
  error.textContent = "";
  warning.hidden = true;
  warning.textContent = "";
}

function renderSource(): void {
  const svg = source.value;
  if (!svg.trim()) {
    clearOutput("Enter SVG to compile it.");
    status.textContent = "Waiting for SVG";
    return;
  }
  preview.showSource(svg);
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
    const report = compileWithDiagnostics(svg, fps.valueAsNumber);
    json = report.json;
    warning.textContent = describeWarnings(report);
    warning.hidden = !warning.textContent;
    elapsed = performance.now() - start;
  } catch (reason) {
    clearOutput("Resolve the compiler error to see the animation.");
    status.textContent = "Compilation failed";
    showError(describeError(reason));
    return;
  }

  try {
    const data: unknown = JSON.parse(json);
    if (!data || typeof data !== "object" || !hasGeometry(data)) {
      clearOutput("No supported paths to preview.");
      status.textContent = "No supported shapes";
      showError("No supported shape paths were found. Convert text to paths or expand <use> references in the source SVG.");
      return;
    }
    status.textContent = "Loading preview…";
    preview.showResult(data, () => {
      outputJson = json;
      compileTime.textContent = elapsed.toFixed(3) + " ms";
      jsonSize.textContent = (encoder.encode(json).byteLength / 1_000).toFixed(2) + " KB";
      status.textContent = "Ready";
      copy.disabled = false;
      download.disabled = false;
    }, renderFailed);
  } catch (reason) {
    renderFailed("Lottie could not render the compiled animation. " + describeError(reason));
  }
}

function renderFailed(message: string): void {
  clearOutput("Lottie preview unavailable.");
  status.textContent = "Preview failed";
  showError(message);
}

function scheduleUpdate(delay = 0): void {
  revision += 1;
  window.clearTimeout(pendingUpdate);
  preview.reset(!!source.value.trim());
  resetExport();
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
