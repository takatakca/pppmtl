import { listKitchens, type Brand, type KitchenId } from "@/config/brands";
import { locationBySlug } from "@/config/locations";
import { locationSlug } from "@/lib/location-hours";

export function readKitchen(search: Record<string, unknown>): { cuisine?: KitchenId | undefined } {
  const value = search["cuisine"];
  return {
    cuisine: value === "ndg" || value === "st-leonard" || value === "hochelaga" ? value : undefined,
  };
}

export function kitchenLocation(kitchen: KitchenId) {
  return locationBySlug(locationSlug(kitchen));
}

export function directoryKitchens(site: Brand) {
  const kitchens = listKitchens(site);
  return site.id === "ppp"
    ? kitchens.filter((k) => kitchenLocation(k)?.lifecycleStatus === "open")
    : kitchens;
}

/** Narrow the list before resolving marketplace links, order buttons or structured data. */
export function directoryBrand(site: Brand, brand: Brand, selected?: KitchenId): Brand {
  if (site.id !== "ppp") return brand;
  const options = directoryKitchens(site);
  return {
    ...brand,
    kitchens: brand.kitchens.filter(
      ({ kitchen }) => options.includes(kitchen) && (!selected || kitchen === selected),
    ),
  };
}
