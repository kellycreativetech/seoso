import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test } from "vitest";

// The site is dark all the time: one daisyUI theme, used regardless of the visitor's system setting.
const css = readFileSync(join(__dirname, "../src/styles/global.css"), "utf8");
const themes = [...css.matchAll(/@plugin "daisyui\/theme" \{([^}]*)\}/g)].map((m) => m[1]);

test("there is exactly one theme, seoso-dark, and it is the default", () => {
  expect(themes).toHaveLength(1);
  expect(themes[0]).toMatch(/name: "seoso-dark";/);
  expect(themes[0]).toMatch(/default: true;/);
  expect(themes[0]).toMatch(/color-scheme: dark;/);
});
