import { describe, expect, it } from "vitest";
import { formatPhoneLink, restaurantProfile } from "./restaurant";

describe("restaurantProfile", () => {
  it("exposes the verified restaurant identity", () => {
    expect(restaurantProfile.name).toBe("LE VERGER");
    expect(restaurantProfile.city).toBe("Ngaoundéré");
    expect(restaurantProfile.phone).toBe("+237 699 44 64 19");
  });

  it("formats a phone number as a telephone link", () => {
    expect(formatPhoneLink("+237 699 44 64 19")).toBe("tel:+237699446419");
  });
});
