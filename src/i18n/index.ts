/**
 * Languages of the editor. Components are written in English; src/i18n/jsx-runtime.ts looks up every label as
 * it is put on the page. To add a language, copy bn.ts, translate the right-hand side and list it below.
 * Wording that is missing from a list stays in English.
 */
type Words = Record<string, string>;

const LISTS: Record<string, () => Promise<{ default: Words }>> = {
  ar: () => import("./ar"),
  bn: () => import("./bn"),
};
const RTL = new Set(["ar"]);

let exact: Map<string, string> | null = null;
let patterns: { test: RegExp; to: string }[] = [];
let cache = new Map<string, string | null>();

export const direction = (lang: string) => (RTL.has(lang) && lang in LISTS ? "rtl" : "ltr");

export async function loadLanguage(lang: string): Promise<void> {
  let words: Words | null = null;
  try {
    words = (await LISTS[lang]?.())?.default ?? null;
  } catch (e) {
    // English is better than no editor
    console.warn("language", e);
  }
  setWords(words);
}

export function setWords(words: Words | null): void {
  exact = words && new Map(Object.entries(words));
  cache = new Map();
  patterns = Object.entries(words ?? {})
    .filter(([from]) => from.includes("{0}"))
    // the most specific pattern first
    .sort(([a], [b]) => b.length - a.length)
    .map(([from, to]) => ({
      test: new RegExp("^" + from.replace(/[.*+?^$()|[\]\\]/g, "\\$&").replace(/\{\d\}(?= (?:pages|files|images|more|matches|areas|selected)|%)/g, "(\\d+)").replace(/\{\d\}/g, "(.+?)") + "$", "s"),
      to,
    }));
}

/** the translation, or null when there is none */
export function lookUp(text: string): string | null {
  if (!exact || text.length > 600) return null;
  const known = cache.get(text);
  if (known !== undefined) return known;
  let found: string | null = null;
  const bare = text.trim();
  if (/[A-Za-z]/.test(bare)) {
    found = exact.get(bare) ?? null;
    if (found === null)
      for (const { test, to } of patterns) {
        const match = test.exec(bare);
        if (!match) continue;
        found = to.replace(/\{(\d)\}/g, (_, n: string) => match[Number(n) + 1] ?? "");
        break;
      }
    // a tooltip with its shortcut, "Undo (Ctrl+Z)", and a label with its value, "Ink colour: Black"
    if (found === null) {
      const shortcut = /^(.+) (\((?:[A-Z?]|(?:Ctrl|Shift)\+\S+)\))$/.exec(bare);
      const start = shortcut && exact.get(shortcut[1]!);
      if (start) found = `${start} ${shortcut[2]}`;
      const pair = !found && /^([^:]+): ([^:]+)$/.exec(bare);
      const [label, value] = pair ? [exact.get(pair[1]!), exact.get(pair[2]!)] : [];
      if (label && value) found = `${label}: ${value}`;
    }
    if (found !== null) found = text.replace(bare, () => found!);
  }
  if (cache.size > 5000) cache.clear();
  cache.set(text, found);
  return found;
}

export const translate = (text: string) => lookUp(text) ?? text;
