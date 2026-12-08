import type { MenuItem } from "@/data/menu";

/** Browser-local PPP Express favourites; never implies account or cross-device sync. */
export function addFavouriteId(favourites: string[], itemId: string): string[] {
  if (!itemId || favourites.includes(itemId)) return favourites;
  return [...favourites, itemId];
}

export function removeFavouriteId(favourites: string[], itemId: string): string[] {
  return favourites.filter((id) => id !== itemId);
}

/** Only currently available items from the active location may appear in PPP Express. */
export function availableFavouriteItems(
  items: MenuItem[],
  favourites: string[],
): MenuItem[] {
  const selected = new Set(favourites);
  return items.filter((item) => item.isAvailable && selected.has(item.id));
}
