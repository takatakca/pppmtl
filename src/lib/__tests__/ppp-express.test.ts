import { describe, expect, it } from "vitest";
import { menuRepository } from "@/lib/menu-repository";
import { favoriteRepository } from "@/lib/customer/repositories";
import {
  addFavouriteId,
  availableFavouriteItems,
  removeFavouriteId,
} from "@/lib/customer/favourites";

describe("PPP Express persistence boundary", () => {
  it("does not claim server persistence while the customer adapter is disabled", async () => {
    expect(await favoriteRepository.list()).toMatchObject({
      ok: false,
      code: "unavailable",
    });
    expect(await favoriteRepository.add("test")).toMatchObject({
      ok: false,
      code: "unavailable",
    });
    expect(await favoriteRepository.remove("test")).toMatchObject({
      ok: false,
      code: "unavailable",
    });
  });

  it("adds a favourite once and removes it without mutating the saved list", () => {
    const initial = ["pizza-one"];
    const added = addFavouriteId(initial, "pizza-two");

    expect(added).toEqual(["pizza-one", "pizza-two"]);
    expect(addFavouriteId(added, "pizza-two")).toBe(added);
    expect(removeFavouriteId(added, "pizza-one")).toEqual(["pizza-two"]);
    expect(initial).toEqual(["pizza-one"]);
  });


  it("ignores blank and duplicate favourite identifiers", () => {
    const initial = ["pizza-one"];
    expect(addFavouriteId(initial, "")).toBe(initial);
    expect(addFavouriteId(initial, "pizza-one")).toBe(initial);
    expect(initial).toEqual(["pizza-one"]);
  });

  it("shows only favourited products that are currently available", () => {
    const available = menuRepository.getItems(null)[0];
    expect(available).toBeDefined();
    const unavailable = { ...available!, id: "__unavailable__", isAvailable: false };
    const unknown = "__unknown_ppp_express__";

    expect(
      availableFavouriteItems([available!, unavailable], [available!.id, unavailable.id, unknown]),
    ).toEqual([available]);
  });

  it("does not expose an unknown favorite from the current catalog", () => {
    expect(
      menuRepository
        .getItems(null)
        .filter((item) => item.isAvailable && item.id === "__unknown_ppp_express__"),
    ).toEqual([]);
  });
});
