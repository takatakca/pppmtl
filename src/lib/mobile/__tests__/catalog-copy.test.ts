import { describe, expect, it } from "vitest";
import { menuRepository } from "@/lib/menu-repository";
import { mobileCatalog } from "@/lib/mobile/mobile-api.server";
import { cloverItemForSite } from "@/data/clover/overlay";

describe("PPP mobile catalogue and website parity", () => {
  const catalog = mobileCatalog("https://pppmtl.com", { onlineOrdering: false, interac: false });
  it("restores the Christmas catering package in the public menu", () => {
    const id = "service-traiteur-noel";
    const row = cloverItemForSite(id)!;
    const item = menuRepository.getItem(id)!;
    expect(item.cloverItemId).toBe(row.id);
    expect(item.price).toBe(row.price / 100);
    // Clover snapshot still has no sellable category; owner order 2026-12-23 restores it on the site.
    expect(row.available).toBe(false);
    expect(row.categoryIds).toEqual([]);
    expect(item.isAvailable).toBe(true);
    expect(item.categoryId).toBe("cat-family-combos");
    expect(item.price).toBe(434.88);
    expect(item.nameEs?.trim()).toBeTruthy();
    expect(item.descriptionEs?.trim()).toBeTruthy();
    expect(menuRepository.getItems(null).filter((dish) => dish.id === id)).toHaveLength(1);
    expect(catalog.items.filter((dish) => dish.id === id)).toHaveLength(1);
  });
  it("keeps retained stale deep links out of the mobile sellable catalogue", () => {
    for (const id of ["clean-water", "cheesecake-chocolat-chips"]) {
      const row = cloverItemForSite(id)!;
      const item = menuRepository.getItem(id)!;
      expect(row.available, id).toBe(false);
      expect(item.isAvailable, id).toBe(false);
      expect(menuRepository.getItems(null).some((dish) => dish.id === id), id).toBe(false);
      expect(catalog.items.some((dish) => dish.id === id), id).toBe(false);
    }
  });
  it("preserves the French inventory, price and translated choices on the phone", () => {
    const items = menuRepository.getItems(null);
    expect(catalog.items.map((i) => i.id)).toEqual(items.map((i) => i.id));
    for (const dish of catalog.items) {
      const clover = cloverItemForSite(dish.id)!;
      const item = menuRepository.getItem(dish.id)!;
      expect(dish.description.fr).toBe(clover.description);
      expect(dish.name.es).toBe(item.nameEs);
      expect(dish.description.es).toBe(item.descriptionEs);
      expect(dish.search).toContain(item.nameEs!.toLowerCase());
      expect(dish.price).toEqual(clover.price / 100);
      expect(dish.orderable).toBe(dish.id === "service-traiteur-noel" ? true : clover.available);
      expect(dish.modifierGroups).toEqual(item.modifierGroups);
    }
  });
  it("keeps all category descriptions in sync and excludes stale product counts and pricing instructions", () => {
    const categories = menuRepository.getCategories(null);
    expect(catalog.categories.map((c) => c.id)).toEqual(categories.map((c) => c.id));
    for (const category of catalog.categories) {
      const web = categories.find((c) => c.id === category.id)!;
      expect(category.description).toEqual({
        fr: web.descriptionFr,
        en: web.descriptionEn,
        es: web.descriptionEs,
      });
      for (const lang of ["fr", "en", "es"] as const) {
        expect(category.description[lang]?.trim().length).toBeGreaterThan(8);
      }
      expect(category.description.es).not.toBe(category.description.en);
      expect(category.description.fr).not.toMatch(/treize poutines|prix confirmé au comptoir/i);
      expect(category.description.en).not.toMatch(/thirteen poutines|priced at the counter/i);
    }
  });
  it("keeps the bread description and does not promise sides with the single wing", () => {
    const wing = catalog.items.find((i) => i.id === "1-ail-de-poulet")!;
    expect(wing.description.en).toMatch(/chicken wing/i);
    expect(wing.description.en).not.toMatch(/celery|carrot|glazed/i);
    expect(wing.description.es).toMatch(/alita/i);
    const bread = catalog.items.find((i) => i.id === "pain-magique")!;
    expect(bread.description.en).toMatch(/bread/i);
    expect(bread.description.es).toMatch(/pan/i);
  });
});
