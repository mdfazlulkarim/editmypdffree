import { afterAll, describe, expect, test } from "vitest";
import ar from "../../src/i18n/ar";
import bn from "../../src/i18n/bn";
import { lookUp, setWords } from "../../src/i18n";

const holes = (s: string) => [...new Set(s.match(/\{\d\}/g) ?? [])].sort().join();

describe("word lists", () => {
  afterAll(() => setWords(null));
  test("every language covers the same wording and keeps names and numbers", () => {
    expect(Object.keys(bn)).toEqual(Object.keys(ar));
    for (const [name, list] of Object.entries({ ar, bn }))
      for (const [from, to] of Object.entries(list)) {
        expect(to.trim(), `${name}: ${from}`).not.toBe("");
        expect(holes(to), `${name}: ${from}`).toBe(holes(from));
      }
  });
  test("finds labels, sentences with names, shortcuts and values", () => {
    setWords(ar);
    expect(lookUp("Download")).toBe("تنزيل");
    expect(lookUp(" of ")).toBe(" من ");
    expect(lookUp("Undo (Ctrl+Z)")).toBe("تراجع (Ctrl+Z)");
    expect(lookUp("Ink colour: Black")).toBe("لون الحبر: أسود");
    expect(lookUp("Page 3 of 12")).toBe("الصفحة 3 من 12");
    expect(lookUp("report.pdf")).toBeNull();
    expect(lookUp("Quarterly pages")).toBeNull();
  });
  test("English needs no list", () => {
    setWords(null);
    expect(lookUp("Download")).toBeNull();
  });
});
