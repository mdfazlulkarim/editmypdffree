/**
 * The start page: plain HTML and this small script. The editor itself (several megabytes) is only
 * downloaded once somebody has a file to open.
 */
import { COPY, type Lang } from "./copy";

const KEY = "editmypdffree.language";
const ACCEPT = "application/pdf,.pdf,image/*,.tif,.tiff";
const byId = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const page = byId("start");
const openButton = byId<HTMLButtonElement>("open");
const status = byId("status");
let lang: Lang = "en";
let percent: number | null = null;
let loading = false;
let error: string | null = null;

/* ---------- language ---------- */

function firstLanguage(): Lang {
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // storage blocked: follow the browser
  }
  for (const wanted of [saved, ...navigator.languages]) {
    const code = wanted?.slice(0, 2).toLowerCase();
    if (code && code in COPY) return code as Lang;
  }
  return "en";
}

function render() {
  const copy = COPY[lang];
  page.lang = lang;
  page.dir = copy.dir ?? "ltr";
  for (const node of page.querySelectorAll<HTMLElement>("[data-t]"))
    node.textContent = copy[node.dataset.t as "title"];
  for (const node of page.querySelectorAll<HTMLElement>("[data-lang]"))
    node.setAttribute("aria-pressed", String(node.dataset.lang === lang));
  status.textContent = error ?? (loading ? copy.loading + (percent === null ? "" : ` ${percent}%`) : "");
  status.toggleAttribute("data-error", error !== null);
  openButton.disabled = loading;
}

for (const node of page.querySelectorAll<HTMLElement>("[data-lang]"))
  node.addEventListener("click", () => {
    lang = node.dataset.lang as Lang;
    try {
      localStorage.setItem(KEY, lang);
    } catch {
      // the choice then lasts for this visit
    }
    render();
    void editor?.then((module) => module.setLanguage(lang));
  });

/* ---------- the editor, on demand ---------- */

type Editor = typeof import("../editor-main");
let editor: Promise<Editor> | null = null;

function loadEditor(): Promise<Editor> {
  editor ??= import("../editor-main").then(async (module) => {
    module.launch({
      setVisible: (visible) => {
        page.hidden = !visible;
        if (visible) void offerDraft();
      },
      setProgress: (value) => {
        percent = value;
        render();
      },
      setError: (message) => {
        error = message;
        render();
      },
    });
    await module.setLanguage(lang);
    return module;
  });
  // a lost connection must not block the next try
  editor.catch(() => (editor = null));
  return editor;
}

async function use(work: (module: Editor) => Promise<unknown> | void) {
  if (loading) return;
  loading = true;
  error = null;
  render();
  try {
    const module = await loadEditor();
    await work(module);
  } catch (e) {
    console.error(e);
    error = COPY[lang].failed;
  } finally {
    loading = false;
    percent = null;
    render();
  }
}

/* ---------- opening ---------- */

const input = document.createElement("input");
input.type = "file";
input.accept = ACCEPT;
input.multiple = true;
input.addEventListener("change", () => {
  const files = [...(input.files ?? [])];
  input.value = "";
  if (files.length) void use((m) => m.openFiles(files));
});
openButton.addEventListener("click", () => input.click());
byId("sample").addEventListener("click", () => void use((m) => m.openSample()));
byId("about").addEventListener("click", () => void use((m) => m.openAbout()));
byId("resume").addEventListener("click", () => void use((m) => m.resumeDraft()));

// until the editor has arrived; afterwards it handles drops itself
const hasFiles = (e: DragEvent) => !editor && !!e.dataTransfer?.types.includes("Files");
window.addEventListener("dragover", (e) => {
  if (!hasFiles(e)) return;
  e.preventDefault();
  page.toggleAttribute("data-over", true);
});
window.addEventListener("dragleave", (e) => {
  if (!e.relatedTarget) page.removeAttribute("data-over");
});
window.addEventListener("drop", (e) => {
  page.removeAttribute("data-over");
  if (!hasFiles(e)) return;
  e.preventDefault();
  const files = [...e.dataTransfer!.files];
  if (files.length) void use((m) => m.openFiles(files));
});

/** unsaved work kept on this device by an earlier visit (src/engine/draft.ts) */
async function offerDraft() {
  let found = false;
  try {
    const known = await indexedDB.databases?.();
    if (known?.some((d) => d.name === "pdfedit-draft"))
      found = await new Promise<boolean>((resolve) => {
        const request = indexedDB.open("pdfedit-draft");
        request.onerror = () => resolve(false);
        request.onsuccess = () => {
          const db = request.result;
          if (!db.objectStoreNames.contains("draft")) return resolve(false);
          const get = db.transaction("draft").objectStore("draft").get("meta");
          get.onsuccess = () => (db.close(), resolve(!!get.result));
          get.onerror = () => (db.close(), resolve(false));
        };
      });
  } catch {
    // private windows may refuse
  }
  byId("resume").hidden = !found;
}

lang = firstLanguage();
render();
void offerDraft();
// a file shared to or opened with the installed app
if (new URLSearchParams(location.search).has("shared")) void use(() => {});
(window as unknown as { launchQueue?: { setConsumer(run: (p: { files?: unknown[] }) => void): void } }).launchQueue?.setConsumer(
  (params) => {
    const handles = (params.files ?? []) as { getFile(): Promise<File> }[];
    if (handles.length) void use(async (m) => m.openFiles(await Promise.all(handles.map((h) => h.getFile()))));
  },
);
