import { describe, expect, it } from "vitest";
import { canAddCartLine } from "@/lib/cart";
import { searchMenu } from "@/lib/search";

describe("Christmas catering search flow", () => {
  it.each(["Noel", "Noël", "traiteur"])(
    "finds the Christmas catering package for %s and lets it be added",
    (query) => {
      const results = searchMenu(query, { lang: "fr", locationId: "loc-ndg-somerled" });
      const item = results.items.find((i) => i.id === "service-traiteur-noel");
      expect(item, query).toBeDefined();
      expect(item!.price).toBe(434.88);
      expect(item!.isAvailable).toBe(true);
      expect(canAddCartLine(item!, 1, {}, "loc-ndg-somerled")).toBe(true);
    },
  );
});
