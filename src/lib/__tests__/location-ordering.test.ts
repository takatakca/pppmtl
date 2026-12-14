import { describe, expect, it } from "vitest";
import { canOrder, restaurantLocations } from "@/config/locations";
import { orderingChannelsForLocation } from "@/lib/location-ordering";

describe("orderingChannelsForLocation", () => {
  it("returns only the marketplace links configured for NDG", () => {
    const ndg = restaurantLocations.find((location) => location.id === "loc-ndg-somerled")!;
    expect(canOrder(ndg)).toBe(true);
    expect(orderingChannelsForLocation(ndg).map((channel) => channel.id)).toEqual([
      "uber_eats",
      "doordash",
      "skip",
    ]);
  });

  it("does not inherit NDG marketplace links for Saint-Léonard", () => {
    const saintLeonard = restaurantLocations.find(
      (location) => location.id === "loc-saint-leonard",
    )!;
    expect(canOrder(saintLeonard)).toBe(false);
    expect(orderingChannelsForLocation(saintLeonard)).toEqual([]);
  });
});
