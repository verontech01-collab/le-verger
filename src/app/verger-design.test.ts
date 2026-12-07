import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
const page = readFileSync(new URL("./page.tsx", import.meta.url), "utf8");
const css = readFileSync(new URL("./globals.css", import.meta.url), "utf8");
describe("LE VERGER premium restaurant experience", () => {
  it("keeps the restaurant identity and essential visitor journeys", () => {
    expect(page).toContain("LE VERGER");
    expect(page).toContain("#reservation");
    expect(page).toContain("#carte");
    expect(page).toContain("Maison Orange");
    expect(page).toContain("La carte est en cours de validation.");
    expect(page).toContain("supabase.from(\"menu_items\")");
    expect(page).toContain("ReservationForm");
  });
  it("uses the botanical editorial art direction and responsive motion", () => {
    expect(css).toContain("--forest:#183D2B");
    expect(css).toContain("--cream:#F6F1E7");
    expect(css).toContain(".hero-photo-main");
    expect(css).toContain(".menu-card");
    expect(css).toContain("@media(max-width:760px)");
    expect(css).toContain("prefers-reduced-motion:reduce");
  });
});
