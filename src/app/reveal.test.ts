import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const component = readFileSync(new URL("./reveal.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");
describe("scroll reveal fallback", () => {
 it("uses IntersectionObserver and visible state", () => { expect(component).toContain("IntersectionObserver"); expect(component).toContain('data-visible'); expect(css).toContain('.reveal[data-visible="true"]'); });
});
