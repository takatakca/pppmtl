import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OrderSheet } from "@/components/layout/order-sheet";
import { READER_STATEMENTS } from "@/lib/programs/__tests__/reviewed-texts";

/**
 * The direct-order button of the order sheet, rendered with the third condition of the switch false and true:
 * "earn points" is shown only once the owner approved that an order placed on this site earns points
 * (`DIRECT_ORDERS_EARN_POINTS` in `src/config/programs.ts`). The shipped value is pinned in
 * `src/config/programs.test.ts`; here both values are set by the test.
 */

const state = vi.hoisted(() => ({ locale: 0, directOrdersEarn: false }));

vi.mock("@/config/programs", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/config/programs")>()),
  directOrdersEarnPoints: () => state.directOrdersEarn,
}));
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
  useNavigate: () => () => undefined,
}));
vi.mock("@/components/order/delivery-address-sheet", () => ({
  DeliveryAddressSheet: () => null,
}));
// The sheet is open, for pickup, at the first location of the real menu and the first real storefront.
vi.mock("@/context/ppp-store", async () => {
  const { menuRepository } = await import("@/lib/menu-repository");
  const { defaultLocation } = await import("@/config/locations");
  const location = menuRepository.getLocations()[0] ?? null;
  return {
    usePPP: () => ({
      orderSheetOpen: true,
      closeOrderSheet: () => undefined,
      openLocationSheet: () => undefined,
      setMode: () => undefined,
      mode: "pickup",
      locationId: location?.id ?? null,
      lang: ["en", "fr", "es"][state.locale],
      // Same rule as the real helper: a text without Spanish falls back to English.
      t: (...choices: Array<string | undefined>) => choices[state.locale] ?? choices[0],
    }),
    useSelectedLocation: () => location,
    useSelectedRestaurantLocation: () => defaultLocation,
  };
});

beforeEach(() => {
  state.locale = 0;
  state.directOrdersEarn = false;
});

describe("order sheet: the direct-order button", () => {
  it.each([
    [0, "Order direct with PPP", "Best price"],
    [1, "Commander direct avec PPP", "Meilleur prix"],
    // The button has no Spanish: a Spanish visitor reads the English.
    [2, "Order direct with PPP", "Best price"],
  ] as const)(
    "promises no points while an order on this site earns none, locale %i",
    (index, button, label) => {
      state.locale = index;
      const html = renderToStaticMarkup(<OrderSheet />);
      expect(html).toContain(button);
      expect(html).toContain(label);
      expect(html).not.toMatch(/earn points|gagnez des points|puntos/i);
    },
  );

  it("shows each pinned text in its own state and in no other, in three languages", () => {
    const byState = READER_STATEMENTS["components/layout/order-sheet.tsx"] ?? {};
    const YES = "direct orders earn points";
    const NO = "direct orders earn no points";
    expect(Object.keys(byState).sort()).toEqual([NO, YES]);
    for (const index of [0, 1, 2]) {
      for (const earns of [false, true]) {
        state.locale = index;
        state.directOrdersEarn = earns;
        const html = renderToStaticMarkup(<OrderSheet />);
        const own = byState[earns ? YES : NO] ?? [];
        const other = byState[earns ? NO : YES] ?? [];
        expect(
          own.some((text) => html.includes(text)),
          `locale ${index}, earns ${earns}`,
        ).toBe(true);
        // "Best price" is the start of "Best price · earn points": only a text of its own is looked for.
        for (const text of other.filter((text) => !own.some((shown) => shown.includes(text)))) {
          expect(html, `locale ${index}, earns ${earns}`).not.toContain(text);
        }
      }
    }
  });

  it("names points only once the owner approved them for orders placed on this site", () => {
    state.directOrdersEarn = true;
    expect(renderToStaticMarkup(<OrderSheet />)).toContain("Best price · earn points");
    state.locale = 1;
    expect(renderToStaticMarkup(<OrderSheet />)).toContain("Meilleur prix · gagnez des points");
  });
});
