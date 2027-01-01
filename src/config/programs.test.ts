import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_REWARDS_CONNECTED,
  DIRECT_ORDERS_EARN_POINTS,
  PROGRAM_MERCHANT_LABEL,
  accountShowsRewards,
  directOrdersEarnPoints,
  inLanguage,
  programDefinitions,
  programState,
  resolveProgram,
  type LocalizedText,
  type ProgramDefinition,
  type ProgramId,
  type ProgramLiveContent,
} from "./programs";

const source = readFileSync(new URL("./programs.ts", import.meta.url), "utf8");

const words = (label: string): LocalizedText => ({
  en: `${label} (fixture, English)`,
  fr: `${label} (fixture, français)`,
  es: `${label} (fixture, español)`,
});

/** A complete owner change, built only for these tests. Nothing here is real approved wording. */
function complete(id: ProgramId): ProgramDefinition {
  return {
    id,
    enabled: true,
    merchant: PROGRAM_MERCHANT_LABEL,
    approval: { approvedBy: "Test owner", approvedOn: "2026-12-31", evidence: "test fixture" },
    live: {
      intro: words("Intro"),
      steps: [words("Step one"), words("Step two")],
      terms: [words("Condition one")],
    },
  };
}

describe("PPP Rewards and gift cards: the shipped switch", () => {
  it.each(["rewards", "giftCards"] as const)("%s is off, with no approval and no wording", (id) => {
    const definition = programDefinitions[id];
    expect(definition).toEqual({
      id,
      enabled: false,
      merchant: "On2GO.CA",
      approval: null,
      live: null,
    });
    expect(programState(id)).toEqual({ id, active: false, reason: "switched_off" });
  });

  it("covers exactly the two programs and names one merchant, On2GO.CA", () => {
    expect(Object.keys(programDefinitions).sort()).toEqual(["giftCards", "rewards"]);
    expect(PROGRAM_MERCHANT_LABEL).toBe("On2GO.CA");
    expect(new Set(Object.values(programDefinitions).map((d) => d.merchant))).toEqual(
      new Set(["On2GO.CA"]),
    );
  });

  it("promises no points in a PPP account until the balance bridge exists", () => {
    expect(ACCOUNT_REWARDS_CONNECTED).toBe(false);
    expect(accountShowsRewards()).toBe(false);
  });

  it("lets no order button say that ordering here earns points", () => {
    expect(DIRECT_ORDERS_EARN_POINTS).toBe(false);
    expect(directOrdersEarnPoints()).toBe(false);
  });

  it("never carries a Clover merchant id, a key or an amount of money", () => {
    // Clover merchant ids are 13 capitals and digits; this public file may only name the merchant.
    expect(source).not.toMatch(/\b[A-Z0-9]{13}\b/);
    // Nothing shaped like a key, a token or a fingerprint either.
    expect(source).not.toMatch(/[A-Za-z0-9_-]{32,}/);
    expect(source).not.toMatch(/\$\s?\d|\d\s?\$|\d+\s?%/);
  });
});

describe("resolveProgram fails closed", () => {
  it.each(["rewards", "giftCards"] as const)("%s is active only when complete", (id) => {
    const definition = complete(id);
    expect(resolveProgram(definition)).toEqual({
      id,
      active: true,
      approval: definition.approval,
      content: definition.live,
    });
  });

  it("stays off while the switch is off, even with everything else filled", () => {
    expect(resolveProgram({ ...complete("rewards"), enabled: false })).toEqual({
      id: "rewards",
      active: false,
      reason: "switched_off",
    });
    // A value that is merely truthy is not a yes.
    expect(
      resolveProgram({ ...complete("rewards"), enabled: "true" as unknown as boolean }).active,
    ).toBe(false);
  });

  it.each(["ON2GO.CA", "On2GO.ca", "on2go.ca", "On2GO", "PPP", "", " On2GO.CA"])(
    "refuses any merchant but On2GO.CA (%j)",
    (merchant) => {
      expect(resolveProgram({ ...complete("giftCards"), merchant })).toEqual({
        id: "giftCards",
        active: false,
        reason: "wrong_merchant",
      });
    },
  );

  it.each([
    ["no approval", null],
    ["no name", { approvedBy: " ", approvedOn: "2026-12-31", evidence: "note" }],
    ["no evidence", { approvedBy: "Matt", approvedOn: "2026-12-31", evidence: "" }],
    ["a date that is not a day", { approvedBy: "Matt", approvedOn: "soon", evidence: "note" }],
    ["an impossible day", { approvedBy: "Matt", approvedOn: "2026-02-30", evidence: "note" }],
    ["a day in another format", { approvedBy: "Matt", approvedOn: "31/12/2026", evidence: "note" }],
    ["an unfinished name", { approvedBy: "TBD", approvedOn: "2026-12-31", evidence: "note" }],
  ] as const)("refuses %s", (_label, approval) => {
    expect(resolveProgram({ ...complete("rewards"), approval })).toEqual({
      id: "rewards",
      active: false,
      reason: "missing_approval",
    });
  });

  const unfinished: Array<[string, () => ProgramLiveContent | null]> = [
    ["no wording at all", () => null],
    ["no steps", () => ({ ...complete("rewards").live!, steps: [] })],
    ["no conditions", () => ({ ...complete("rewards").live!, terms: [] })],
    [
      "a missing French intro",
      () => ({ ...complete("rewards").live!, intro: { ...words("Intro"), fr: "" } }),
    ],
    [
      "a missing Spanish intro",
      () => ({ ...complete("rewards").live!, intro: { ...words("Intro"), es: "  " } }),
    ],
    [
      "a step missing in one language",
      () => ({
        ...complete("rewards").live!,
        steps: [words("Step one"), { ...words("Step two"), en: "" }],
      }),
    ],
    [
      "a condition still marked TODO",
      () => ({
        ...complete("rewards").live!,
        terms: [{ ...words("Condition"), en: "TODO write the limit" }],
      }),
    ],
    [
      "filler text",
      () => ({
        ...complete("rewards").live!,
        intro: { ...words("Intro"), fr: "Lorem ipsum dolor sit amet" },
      }),
    ],
    [
      "an open question left in the text",
      () => ({
        ...complete("rewards").live!,
        terms: [{ ...words("Condition"), es: "Válido hasta ???" }],
      }),
    ],
  ];

  it.each(unfinished)("refuses %s", (_label, live) => {
    expect(resolveProgram({ ...complete("rewards"), live: live() })).toEqual({
      id: "rewards",
      active: false,
      reason: "incomplete_content",
    });
  });

  it("accepts ordinary Spanish that contains the word todo", () => {
    const live = {
      ...complete("giftCards").live!,
      terms: [{ ...words("Condition"), es: "Válida en todo el menú." }],
    };
    expect(resolveProgram({ ...complete("giftCards"), live }).active).toBe(true);
  });

  it("reports the first missing part in a fixed order: switch, merchant, approval, wording", () => {
    const nothing: ProgramDefinition = {
      id: "rewards",
      enabled: true,
      merchant: "Another merchant",
      approval: null,
      live: null,
    };
    expect(resolveProgram(nothing)).toMatchObject({ reason: "wrong_merchant" });
    expect(resolveProgram({ ...nothing, merchant: PROGRAM_MERCHANT_LABEL })).toMatchObject({
      reason: "missing_approval",
    });
    expect(
      resolveProgram({
        ...nothing,
        merchant: PROGRAM_MERCHANT_LABEL,
        approval: complete("rewards").approval,
      }),
    ).toMatchObject({ reason: "incomplete_content" });
  });
});

describe("inLanguage", () => {
  it("always hands Spanish to the page helper, so live wording never falls back to English", () => {
    const seen: Array<string | undefined> = [];
    const t = (en: string, fr: string, es?: string) => {
      seen.push(en, fr, es);
      return es ?? en;
    };
    expect(inLanguage(words("Intro"), t)).toBe("Intro (fixture, español)");
    expect(seen).toEqual([
      "Intro (fixture, English)",
      "Intro (fixture, français)",
      "Intro (fixture, español)",
    ]);
  });
});
