import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

const css = readFileSync("src/tokens.css", "utf8");
const [light, dark] = css.split('[data-theme="dark"]').map(readTokens);

function readTokens(block: string) {
  return Object.fromEntries(
    [...block.matchAll(/(--[\w-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]),
  );
}

// WCAG 2 contrast ratio
function contrast(a: string, b: string) {
  const [hi, lo] = [a, b].map(luminance).sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test.each([
  ["light", light],
  ["dark", { ...light, ...dark }],
])("text meets WCAG AA contrast in the %s theme", (_, t) => {
  expect(contrast("#000000", "#ffffff")).toBeCloseTo(21);
  for (const [text, surface] of [
    ["--on-accent", "--accent"],
    ["--accent", "--bg"],
    ["--accent", "--card"],
    ["--fg", "--bg"],
    ["--fg", "--card"],
    ["--fg-soft", "--bg"],
  ]) {
    expect(contrast(t[text], t[surface]), `${text} on ${surface}`).toBeGreaterThanOrEqual(4.5);
  }
});
