import { describe, expect, it } from "vitest";

import { formatPrice, services } from "@/lib/site";

describe("service prices", () => {
  it("shows 'Cena na dotaz' when a price has not been confirmed", () => {
    expect(formatPrice(null)).toBe("Cena na dotaz");
  });

  it("shows a confirmed price in Czech crowns", () => {
    expect(formatPrice(450)).toBe("450 Kč");
  });

  it("ships with no invented prices", () => {
    expect(services.map((s) => s.priceCzk)).toEqual([null, null, null, null]);
  });
});
