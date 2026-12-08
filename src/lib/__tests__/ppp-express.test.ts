import { describe, expect, it } from "vitest";
import { menuRepository } from "@/lib/menu-repository";
import { favoriteRepository } from "@/lib/customer/repositories";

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

  it("does not expose an unknown favorite from the current catalog", () => {
    expect(
      menuRepository
        .getItems(null)
        .filter((item) => item.isAvailable && item.id === "__unknown_ppp_express__"),
    ).toEqual([]);
  });
});
