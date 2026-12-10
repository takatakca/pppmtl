import { describe, expect, it } from "vitest";
import { restaurantLocations, locationBySlug } from "./locations";
import { hoursLabel, regularHours } from "./restaurant-hours";

describe("PPP published restaurant hours", () => {
  it.each([
    [
      "ndg",
      "16:00",
      "03:00",
      "Tous les jours de 16 h à 3 h le lendemain",
      "the next day",
      "del día siguiente",
    ],
    ["saint-leonard", "11:00", "23:00", "Tous les jours de 11 h à 23 h", "11:00 PM", "23:00"],
  ])(
    "shows %s kitchen hours in all languages without guessing current status",
    (slug, opens, closes, fr, en, es) => {
      const store = locationBySlug(slug!)!;
      expect(regularHours(store)).toEqual({ opens, closes });
      expect(hoursLabel(store, (_en, fr) => fr)).toBe(fr);
      expect(hoursLabel(store, (en) => en)).toContain(en!);
      expect(hoursLabel(store, (_en, _fr, es) => es)).toContain(es!);
      expect(store.statusNote).toBeNull();
      expect(
        regularHours({ ...store, openingHours: { ...store.openingHours, sunday: [] } }),
      ).toBeNull();
      expect(regularHours({ ...store, lifecycleStatus: "temporarily_closed" })).toBeNull();
    },
  );
  it("does not list hours for inactive branches", () => {
    expect(restaurantLocations.filter(regularHours).map((s) => s.slug)).toEqual([
      "ndg",
      "saint-leonard",
    ]);
  });
});
