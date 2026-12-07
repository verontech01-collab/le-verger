import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const component = readFileSync(new URL("./scroll-story.tsx", import.meta.url), "utf8");
const stylesheet = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

describe("LE VERGER scroll-led restaurant story", () => {
  it("ports the original six-stage scroll narrative into the restaurant identity", () => {
    expect(component).toContain("Bienvenue");
    expect(component).toContain("Cuisine locale");
    expect(component).toContain("Grillades");
    expect(component).toContain("Moments partagés");
    expect(component).toContain("Événements");
    expect(component).toContain("Réservation");
    expect(component).not.toContain("waffle");
    expect(component).not.toContain("Square Nine");
    expect(component).not.toContain("images.unsplash.com");
    expect(component).toContain("/images/verger-ambiance.webp");
  });

  it("updates the stage and the progressive ticket from scroll position", () => {
    expect(component).toContain("requestAnimationFrame");
    expect(component).toContain("verger-story-ticket");
    expect(component).toContain("aria-current");
    expect(component).toContain("scrollTo");
    expect(component).toContain("setProgress");
  });

  it("keeps the stage sticky and responsive, with reduced-motion fallback", () => {
    expect(stylesheet).toContain(".verger-film");
    expect(stylesheet).toContain(".verger-stage");
    expect(stylesheet).toContain(".verger-rail");
    expect(stylesheet).toContain("@media(prefers-reduced-motion:reduce)");
  });
});
