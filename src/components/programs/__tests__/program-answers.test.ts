import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProgramId, ResolvedProgram } from "@/config/programs";
import { READER_STATEMENTS } from "@/lib/programs/__tests__/reviewed-texts";

/**
 * The support answers and the assistant's knowledge read the switch once, when their file is loaded. Here each
 * file is loaded again with the switch off, with rewards on and with gift cards on, so what a customer is
 * told is checked in every state, whatever the shipped switch says. The ON wording is a test fixture.
 */

const on = vi.hoisted(() => ({ rewards: false, giftCards: false }));

vi.mock("@/config/programs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/config/programs")>();
  const words = (label: string) => ({ en: label, fr: label, es: label });
  return {
    ...actual,
    programState: (id: ProgramId): ResolvedProgram =>
      on[id]
        ? {
            id,
            active: true,
            approval: {
              approvedBy: "Test owner",
              approvedOn: "2026-12-31",
              evidence: "test fixture",
            },
            content: { intro: words("intro"), steps: [words("step")], terms: [words("condition")] },
          }
        : { id, active: false, reason: "switched_off" },
  };
});

/** Both files, loaded afresh so they read the switch as the test set it. */
async function told() {
  vi.resetModules();
  const { faqEntries } = await import("@/data/support");
  const { knowledgeFacts } = await import("@/knowledge");
  const answer = (id: string) => {
    const entry = faqEntries.find((candidate) => candidate.id === id);
    if (!entry) throw new Error(`No support answer "${id}"`);
    return entry;
  };
  const loyalty = knowledgeFacts.find((fact) => fact.id === "loyalty-status");
  if (!loyalty) throw new Error("No loyalty fact");
  return { rewards: answer("rewards-guest"), giftCards: answer("gift-cards-how"), loyalty };
}

/** Every text a freshly loaded file holds, whatever its shape. */
function textsOf(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(textsOf);
  if (value !== null && typeof value === "object") return Object.values(value).flatMap(textsOf);
  return [];
}

beforeEach(() => {
  on.rewards = false;
  on.giftCards = false;
});

describe("every pinned text of the two files is there in its own state and in no other", () => {
  const FILES = {
    "data/support.ts": () => import("@/data/support"),
    "knowledge/index.ts": () => import("@/knowledge"),
  } as const;
  const holds = (state: string): boolean | null => {
    if (state === "rewards on") return on.rewards;
    if (state === "rewards off") return !on.rewards;
    if (state === "gift cards on") return on.giftCards;
    if (state === "gift cards off") return !on.giftCards;
    return null;
  };

  it.each(Object.keys(FILES) as Array<keyof typeof FILES>)("%s", async (name) => {
    const byState = READER_STATEMENTS[name] ?? {};
    const conditional = Object.keys(byState).filter((state) => !["always", "code"].includes(state));
    expect(conditional.length).toBeGreaterThanOrEqual(2);
    for (const rewards of [false, true]) {
      for (const giftCards of [false, true]) {
        on.rewards = rewards;
        on.giftCards = giftCards;
        vi.resetModules();
        const held = textsOf(await FILES[name]());
        for (const state of conditional) {
          const pinned = byState[state] ?? [];
          const found = pinned.filter((text) => held.includes(text));
          const where = `${state}, with rewards ${rewards} and gift cards ${giftCards}`;
          // In its own state every text of the list is there. In the other state none is, a path set
          // aside: another entry may link to the same page, and the link has its own test below.
          if (holds(state)) expect(found, where).toEqual(pinned);
          else
            expect(
              found.filter((text) => !text.startsWith("/")),
              where,
            ).toEqual([]);
        }
      }
    }
  });
});

describe("support answers and the assistant's knowledge follow the switch", () => {
  it("switch off: no points are issued, and gift cards are a call to the restaurant", async () => {
    const { rewards, giftCards, loyalty } = await told();
    expect(rewards.answerEn).toBe("No. PPP does not currently issue or track loyalty points.");
    expect(rewards.answerFr).toBe(
      "Non. PPP n’attribue et ne comptabilise aucun point de fidélité pour le moment.",
    );
    expect(giftCards.answerEn).toMatch(/^Call your restaurant to check gift card availability/);
    expect(giftCards.answerFr).toMatch(/^Appelez le restaurant/);
    expect(loyalty.en).toMatch(/^PPP rewards are being built\. No points are being counted yet/);
    expect(loyalty.fr).toMatch(/^Les récompenses PPP sont en préparation\./);
    expect(loyalty.es).toMatch(/^Las recompensas PPP están en preparación\./);
    expect(loyalty.href).toBe("/account");
  });

  it("rewards on: the answers point to the rewards page, and gift cards do not change", async () => {
    on.rewards = true;
    const { rewards, giftCards, loyalty } = await told();
    expect(rewards.answerEn).toBe("The PPP Rewards page explains who earns points and how.");
    expect(rewards.answerFr).toBe(
      "La page des récompenses PPP explique qui accumule des points et comment.",
    );
    expect(loyalty.en).toBe("PPP Rewards is active. The rewards page explains how it works.");
    expect(loyalty.fr).toMatch(/^Les récompenses PPP sont actives\./);
    expect(loyalty.es).toMatch(/^PPP Rewards está activo\./);
    expect(loyalty.href).toBe("/rewards");
    expect(giftCards.answerEn).toMatch(/^Call your restaurant/);
  });

  it("gift cards on: the answer points to the gift cards page, and rewards do not change", async () => {
    on.giftCards = true;
    const { rewards, giftCards, loyalty } = await told();
    expect(giftCards.answerEn).toMatch(/^The gift cards page explains how PPP gift cards work\./);
    expect(giftCards.answerFr).toMatch(/^La page des cartes-cadeaux explique/);
    expect(rewards.answerEn).toMatch(/^No\. PPP does not currently issue or track/);
    expect(loyalty.en).toMatch(/^PPP rewards are being built/);
  });

  it.each([
    [false, false],
    [true, false],
    [false, true],
    [true, true],
  ])(
    "never says this site sells a card (rewards %s, gift cards %s)",
    async (rewardsOn, cardsOn) => {
      on.rewards = rewardsOn;
      on.giftCards = cardsOn;
      const { giftCards } = await told();
      expect(giftCards.answerEn).toContain("This site does not sell or issue cards.");
      expect(giftCards.answerFr).toContain("Le site ne vend et ne délivre aucune carte.");
    },
  );
});
