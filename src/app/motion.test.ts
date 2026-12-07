import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const stylesheet = readFileSync(new URL("./globals.css", import.meta.url), "utf8");
const reveal = readFileSync(new URL("./reveal.tsx", import.meta.url), "utf8");
describe("LE VERGER motion design", () => {
  it("animates the botanical hero and reveals sections using a browser observer", () => {
    expect(stylesheet).toContain("@keyframes hero-zoom");
    expect(stylesheet).toContain(".reveal[data-visible=\"true\"]");
    expect(reveal).toContain("IntersectionObserver");
    expect(stylesheet).toContain(".menu-card:hover");
    expect(stylesheet).toContain(".hero-photo-main");
  });
  it("respects reduced-motion accessibility preferences", () => {
    expect(stylesheet).toContain("prefers-reduced-motion:reduce");
    expect(stylesheet).toContain("scroll-behavior:auto");
    expect(stylesheet).toContain(".reveal{opacity:1!important");
  });
});
