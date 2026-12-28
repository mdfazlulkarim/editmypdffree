/** The editor. Loaded by the start page (src/start/main.ts) when there is something to open. */
import { StrictMode } from "react";
import { createRoot, type Root } from "react-dom/client";
import { App } from "./App";
import { warmUpEngine } from "./engine/client";
import { useStore } from "./store";
import { openSample as sample } from "./ui/shell/actions";
import { prefetchEngine, useBoot } from "./ui/shell/boot";
import { direction, loadLanguage } from "./i18n";
import "./ui/tokens.css";

export interface StartPage {
  setVisible(visible: boolean): void;
  /** percent of the first download, null when there is nothing to wait for */
  setProgress(percent: number | null): void;
  setError(message: string | null): void;
}

export function launch(page: StartPage): void {
  // the engine starts once it has been downloaded
  void prefetchEngine().finally(warmUpEngine);
  // test hook: lets end-to-end tests read state; contains nothing secret
  Object.assign(window, { __pdfedit: useStore });
  useBoot.subscribe((s) => page.setProgress(s.ready ? null : s.percent));
  useStore.subscribe((s, before) => {
    const open = s.doc !== null || s.image !== null;
    if (open !== (before.doc !== null || before.image !== null)) page.setVisible(!open);
    if (s.openError !== before.openError) page.setError(s.openError);
  });
}

const element = document.getElementById("root")!;
let root: Root | null = null;

/** draws the editor in this language; called again when another one is chosen on the start page */
export async function setLanguage(lang: string): Promise<void> {
  await loadLanguage(lang);
  element.lang = lang;
  element.dir = direction(lang);
  root ??= createRoot(element);
  root.render(
    <StrictMode>
      <App key={lang} />
    </StrictMode>,
  );
}

export const openFiles = (files: File[]) => useStore.getState().openFiles(files);
export const openSample = () => sample();
export const resumeDraft = () => useStore.getState().resumeDraft();
export const openAbout = () => useStore.getState().openPanel("about");
