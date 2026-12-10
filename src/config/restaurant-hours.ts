import { formatTime, KITCHENS, type KitchenId } from "@/config/brands";
import type { RestaurantLocation } from "@/config/locations";

type Store = Pick<RestaurantLocation, "openingHours" | "lifecycleStatus">;
const week = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

// PPP's kitchen schedule is also published by the mobile catalogue.
// It does not establish live availability, holiday hours or a marketplace schedule.
export function weeklyHours(id: KitchenId): Store["openingHours"] {
  const hours = KITCHENS[id].hours;
  if (!hours) return null;
  return Object.fromEntries(week.map((day) => [day, [{ ...hours }]]));
}

export function regularHours(store: Store) {
  const { openingHours } = store;
  if (store.lifecycleStatus !== "open" || !openingHours) return null;
  const first = openingHours.monday?.[0];
  if (
    !first ||
    !week.every((day) => {
      const shifts = openingHours[day];
      return (
        shifts?.length === 1 &&
        shifts[0]?.opens === first.opens &&
        shifts[0]?.closes === first.closes
      );
    })
  )
    return null;
  return first;
}

export function hoursLabel(store: Store, t: (en: string, fr: string, es: string) => string) {
  const shift = regularHours(store);
  if (!shift) return null;
  const { opens, closes } = shift;
  const overnight = closes < opens;
  return t(
    `Daily, ${formatTime(opens, "en")} to ${formatTime(closes, "en")}${overnight ? " the next day" : ""}`,
    `Tous les jours de ${formatTime(opens, "fr")} à ${formatTime(closes, "fr")}${overnight ? " le lendemain" : ""}`,
    `Todos los días de ${opens} a ${closes}${overnight ? " del día siguiente" : ""}`,
  );
}
