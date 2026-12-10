import { describe, expect, it } from "vitest";
import { menuRepository } from "@/lib/menu-repository";
import { mobileCatalog } from "@/lib/mobile/mobile-api.server";
import { cloverItemForSite, siteModifierGroups } from "@/data/clover/overlay";
import dishCopy from "@/data/clover/dish-copy.json";
import { poutineTranslations } from "@/data/clover/poutine-copy";

describe("PPP multilingual catalogue", () => {
  const catalog = mobileCatalog("https://pppmtl.com", { onlineOrdering: false, interac: false });
  it("covers every active Clover item exactly once without changing its source data", () => {
    const ids = [...Object.keys(dishCopy), ...poutineTranslations.keys()];
    expect(new Set(ids).size).toBe(ids.length);
    expect(new Set(catalog.items.map((i) => cloverItemForSite(i.id)?.id))).toEqual(new Set(ids));
    for (const dish of catalog.items) {
      const clover = cloverItemForSite(dish.id)!;
      const item = menuRepository.getItem(dish.id)!;
      expect(dish.description.fr).toBe(clover.description);
      expect(dish.name.es).toBe(item.nameEs);
      expect(dish.description.es).toBe(item.descriptionEs);
      expect(dish.search).toContain(dish.name.es.toLowerCase());
      expect(dish.price).toEqual(clover.price / 100);
      expect(dish.orderable).toBe(clover.available);
      expect(dish.modifierGroups).toEqual(siteModifierGroups(clover.id));
    }
  });
  it("has substantive copy in all three languages for dishes and categories", () => {
    for (const entry of [...catalog.items, ...catalog.categories]) {
      for (const lang of ["fr", "en", "es"] as const) {
        expect(entry.name[lang].trim().length).toBeGreaterThan(0);
        expect(entry.description[lang].trim().length).toBeGreaterThan(8);
      }
      expect(entry.description.es).not.toBe(entry.description.en);
      expect(entry.description.en).not.toMatch(
        /built with|^choose |thirteen poutines|priced at the counter/i,
      );
    }
    for (const category of catalog.categories) {
      expect(category.name.es).toBe(
        menuRepository.getCategories(null).find((c) => c.id === category.id)?.nameEs,
      );
      expect(category.description.fr).not.toMatch(/treize poutines|prix confirmé au comptoir/i);
    }
  });
  it("does not promise accompaniments for a single chicken wing", () => {
    const wing = catalog.items.find((i) => i.id === "1-ail-de-poulet")!;
    expect(wing.description.en).toMatch(/chicken wing/i);
    expect(wing.description.en).not.toMatch(/celery|carrot|glazed/i);
    expect(wing.description.es).toMatch(/alita/i);
  });
});
