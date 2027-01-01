import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { READER_STATEMENTS, REVIEWED_TEXTS } from "./reviewed-texts";
import { statementsIn } from "./switch-conditions";
import {
  INTERNAL_READERS,
  PROGRAM_WORDS,
  REVIEWED,
  inventory,
  namedOutsideSrc,
} from "./statement-inventory";

/**
 * A guard wider than the list of promises in src/config/program-claims.test.ts: every file that names PPP
 * Rewards or PPP gift cards either reads the switch or was read line by line and sorted, and every text that
 * names them is pinned. A new mention, in a new file or in a file already read, fails here until someone
 * looks at it.
 */
const found = inventory();

describe("the words that name the programs", () => {
  it.each([
    [
      "English",
      "rewards, reward, loyalty, loyal, gift card, gift-cards, giftCards, gift certificate",
    ],
    [
      "English",
      "e-gift, voucher, store credit, cashback, cash back, punch card, stamp cards, perks, points",
    ],
    [
      "French",
      "récompenses, recompense, fidélité, fidelite, fidélisation, carte-cadeau, cartes cadeaux",
    ],
    ["French", "chèque-cadeau, certificat-cadeau, bon cadeau, points"],
    [
      "Spanish",
      "recompensas, premios, fidelidad, fidelización, lealtad, tarjeta de regalo, puntos",
    ],
    ["Spanish", "tarjetas regalo, certificado de regalo, cheque regalo"],
    ["the two apps", "LOY4LTY, REW4RD"],
  ])("catches every %s wording", (_language, list) => {
    for (const wording of list.split(", ")) expect(PROGRAM_WORDS.test(wording), wording).toBe(true);
  });

  it("leaves ordinary words alone", () => {
    const ordinary = [
      "entry points",
      "a point on the map",
      "breakpoints",
      "disappoints",
      "cadeau",
      "regalo",
      "a gift",
      "award-winning",
    ];
    for (const wording of ordinary) expect(PROGRAM_WORDS.test(wording), wording).toBe(false);
  });
});

describe("every file that names the programs is accounted for", () => {
  it("reads the source tree: code, data, notes and styles", () => {
    expect(found.files).toBeGreaterThan(300);
  });

  it("leaves no file unsorted: it reads the switch, or it has been read and sorted", () => {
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

  it("has a test load each of them with the switch set both ways", () => {
    // The three files that set the switch off and on, then render a surface or load an answer.
    const bothWays = [
      "program-surfaces.test.tsx",
      "order-sheet-points.test.tsx",
      "program-answers.test.ts",
    ]
      .map((name) =>
        readFileSync(
          new URL(`../../../components/programs/__tests__/${name}`, import.meta.url),
          "utf8",
        ),
      )
      .join("\n");
    /** Shown only inside the two program pages, which those tests render. */
    const THROUGH: Record<string, string> = {
      "components/programs/program-details.tsx": "routes/rewards.tsx",
    };
    const unloaded = found.customerReaders.filter((name) => {
      const loaded = (THROUGH[name] ?? name).replace(/\.tsx?$/, "").replace(/\/index$/, "");
      return (
        !bothWays.includes(`from "@/${loaded}"`) && !bothWays.includes(`import("@/${loaded}")`)
      );
    });
    expect(unloaded).toEqual([]);
  });

  it("knows the internal files that read it", () => {
    expect(found.internalReaders).toEqual([...INTERNAL_READERS].sort());
  });

  it("finds neither program named in the mobile app or in the static files", () => {
    expect(namedOutsideSrc()).toEqual([]);
  });
});

describe("every text that names the programs is pinned", () => {
  it("in each file that does not read the switch: the exact texts that were read", () => {
    expect(Object.keys(REVIEWED_TEXTS).sort()).toEqual(Object.keys(REVIEWED).sort());
    for (const name of Object.keys(REVIEWED)) {
      expect(found.namingTextsOf(name), name).toEqual(REVIEWED_TEXTS[name]);
    }
  });

  it("in each file that reads the switch: every text, under the state in which the code shows it", () => {
    const readers = [...found.customerReaders, ...found.internalReaders].sort();
    expect(Object.keys(READER_STATEMENTS).sort()).toEqual(readers);
    for (const name of readers) {
      // On a mismatch: read the text that changed or moved, check that it is true in the state where it now
      // shows, then update its list in reviewed-texts.ts.
      const shown = statementsIn({ name, text: found.textOf(name) });
      expect({ [name]: shown }).toEqual({ [name]: READER_STATEMENTS[name] });
    }
  });

  it("knows every state a text is filed under", () => {
    const states = new Set(
      Object.values(READER_STATEMENTS).flatMap((byState) => Object.keys(byState)),
    );
    const known = [
      "always",
      "code",
      "rewards on",
      "rewards off",
      "gift cards on",
      "gift cards off",
      "points in account",
      "no points in account",
      "direct orders earn points",
      "direct orders earn no points",
    ];
    expect(Array.from(states).filter((state) => !known.includes(state))).toEqual([]);
  });

  /**
   * The pins above are exact, so this is a second lock on the two wordings that must never change sides,
   * even by someone who updates a pin without reading it. English, French and Spanish.
   */
  const SAYS_IT_RUNS =
    /\b(is active|sont actives|(?<!no )está activo|are available|sont offertes|(?<!no )están disponibles|are here|sont là|ya están aquí)\b/i;
  const SAYS_NOT_YET =
    /not active yet|pas encore acti|aún no está activo|in preparation|en préparation|en preparación|being prepared|being built|are coming|s'en viennent|llegan pronto|on the way|vienen pronto/i;
  const SAYS_YES = ["rewards on", "gift cards on"];

  it("says a program runs only where the switch says it is on, and 'not yet' never there", () => {
    const misplaced: string[] = [];
    for (const name of found.customerReaders) {
      for (const [state, texts] of Object.entries(READER_STATEMENTS[name] ?? {})) {
        for (const text of texts) {
          if (SAYS_IT_RUNS.test(text) && !SAYS_YES.includes(state))
            misplaced.push(`${state}: ${text}`);
          if (SAYS_NOT_YET.test(text) && SAYS_YES.includes(state))
            misplaced.push(`${state}: ${text}`);
        }
      }
    }
    expect(misplaced).toEqual([]);
  });

  it("has sentences of both kinds to check", () => {
    const texts = found.customerReaders.flatMap((name) =>
      Object.values(READER_STATEMENTS[name] ?? {}).flat(),
    );
    expect(texts.filter((text) => SAYS_IT_RUNS.test(text)).length).toBeGreaterThanOrEqual(10);
    expect(texts.filter((text) => SAYS_NOT_YET.test(text)).length).toBeGreaterThanOrEqual(15);
  });

  it("a comment-only file holds no text that names the programs", () => {
    for (const name of found.reviewed.comment) expect(found.namingTextsOf(name), name).toEqual([]);
  });

  it("a label names a page or links to it: five words at most, never a sentence", () => {
    for (const name of found.reviewed.label) {
      for (const text of found.namingTextsOf(name)) {
        expect(text.split(" ").length, `${name}: ${text}`).toBeLessThanOrEqual(5);
      }
    }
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
