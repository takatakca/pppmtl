import { describe, expect, it } from "vitest";
import { INTERNAL_READERS, inventory, namedOutsideSrc } from "./statement-inventory";

/**
 * A guard wider than the list of promises in src/config/program-claims.test.ts: every file that names PPP
 * Rewards or PPP gift cards either reads the switch or was read by a person and sorted. A new mention in a new
 * file fails here until someone looks at it.
 */
const found = inventory();

describe("every file that names the programs is accounted for", () => {
  it("reads the source tree", () => {
    expect(found.files).toBeGreaterThan(150);
  });

  it("leaves no file unsorted: it reads the switch, or a person has read it", () => {
    expect(found.unsorted).toEqual([]);
  });

  it("keeps no entry for a file that changed since it was read", () => {
    expect(found.stale).toEqual([]);
  });

  it("knows the files shown to customers that read the switch", () => {
    expect(found.customerReaders).toEqual([
      "components/account/auth-shell.tsx",
      "components/account/member-dashboard.tsx",
      "components/account/signed-out-hero.tsx",
      "components/auth/identity-gate.tsx",
      "components/home/account-module.tsx",
      "components/home/rewards.tsx",
      "components/layout/order-sheet.tsx",
      "components/programs/program-details.tsx",
      "data/support.ts",
      "knowledge/index.ts",
      "routes/account_.sign-up.tsx",
      "routes/gift-cards.tsx",
      "routes/rewards.tsx",
    ]);
  });

  it("knows the internal files that read it", () => {
    expect(found.internalReaders).toEqual([...INTERNAL_READERS].sort());
  });

  it("finds neither program named in the mobile app or in the static files", () => {
    expect(namedOutsideSrc()).toEqual([]);
  });
});

describe("statements that do not follow the switch", () => {
  // Each one is shown in both states. Whether it stays is the owner's call: no wording was changed here.
  // If one is edited or made to follow the switch, this test and the package document change with it.
  it("are three, and none of them reads the switch", () => {
    expect(found.reviewed.outside).toEqual([
      "components/home/gift-card-block.tsx",
      "routes/__root.tsx",
      "routes/account.tsx",
    ]);
  });

  it("home page tile: presents gift cards as a gift to give", () => {
    const tile = found.textOf("components/home/gift-card-block.tsx");
    expect(tile).toContain('t("Give PPP.", "Offrez PPP.")');
    expect(tile).toContain("the easiest gift in NDG.");
    expect(tile).toContain('to="/gift-cards"');
  });

  it("site-wide search description: names both programs", () => {
    expect(found.textOf("routes/__root.tsx")).toContain(
      "shawarma combos, PPP Rewards and gift cards.",
    );
  });

  it("account search description: names points and gift cards in the account", () => {
    const account = found.textOf("routes/account.tsx");
    expect(account).toContain("recent orders, rewards points, favourites and gift cards.");
    expect(account).toContain("Recent orders, rewards, favourites and gift cards.");
  });
});
