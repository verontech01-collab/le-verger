import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(new URL("./page.tsx", import.meta.url), "utf8");
const stylesheet = readFileSync(new URL("./globals.css", import.meta.url), "utf8");

describe("LE VERGER Google Maps location", () => {
  it("embeds the exact Google Maps location supplied for Restaurant Le Verger", () => {
    expect(page).toContain("7.320592");
    expect(page).toContain("&z=19&output=embed");
    expect(page).toContain("13.5768681");
    expect(page).toContain("maps.google.com/maps");
    expect(page).toContain('title="Localisation de LE VERGER sur Google Maps"');
  });

  it("provides a responsive map and a direct directions link", () => {
    expect(page).toContain('loading="lazy"');
    expect(page).toContain("Préparer mon itinéraire");
    expect(page).toContain("map-frame");
    expect(stylesheet).toContain(".map-frame");
    expect(stylesheet).toContain("border-radius:22px");
    expect(stylesheet).toContain("@media(max-width:760px)");
  });
});
