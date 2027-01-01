import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { ProgramId, ResolvedProgram } from "./programs";

/**
 * Words about PPP Rewards and gift cards outside the two program pages: the support answers, the assistant's
 * knowledge base, and a guard that no source file promises points or a card sale without reading the switch.
 */

const SRC = fileURLToPath(new URL("../", import.meta.url));

function sourceFiles(dir = SRC): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}${entry.name}`;
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : sourceFiles(`${path}/`);
    const isSource = /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name);
    return isSource && entry.name !== "routeTree.gen.ts" ? [path] : [];
  });
}

const files = sourceFiles().map((path) => ({
  name: path.slice(SRC.length),
  text: readFileSync(path, "utf8"),
}));

/** Only true once a program really runs, so each must sit behind the switch. */
const PROMISES = [
  /keep your (points|rewards)/i,
  /conservez vos (points|récompenses)/i,
  /get your ppp points/i,
  /obtenez vos points/i,
  /earn (eligible )?(rewards|points)/i,
  /gagner des (récompenses|points)/i,
  /rewards follow your account/i,
  /points suivent votre compte/i,
  /points on every/i,
];

/** Never true on this site: it does not sell, send or redeem a card, and no rule was approved for earning. */
const FALSE_CLAIMS = [
  /buy and send one any time/i,
  /achetez-en une quand vous voulez/i,
  /start earning/i,
  /pour en gagner/i,
  /empezar a acumular/i,
];

describe("no page promises points or a gift-card sale on its own", () => {
  it("reads the source tree", () => {
    expect(files.length).toBeGreaterThan(150);
    expect(files.map((f) => f.name)).toContain("config/programs.ts");
  });

  it("keeps every promise about points behind the switch in src/config/programs.ts", () => {
    // The switch file itself only explains the conditions; every other file is checked.
    const promising = files.filter(
      (f) => f.name !== "config/programs.ts" && PROMISES.some((p) => p.test(f.text)),
    );
    // The surfaces that may name points, each only once its own condition in the switch file is true.
    expect(promising.map((f) => f.name).sort()).toEqual([
      "components/account/auth-shell.tsx",
      "components/account/signed-out-hero.tsx",
      "components/auth/identity-gate.tsx",
      "components/home/account-module.tsx",
      "components/layout/order-sheet.tsx",
      "data/support.ts",
      "routes/account_.sign-up.tsx",
    ]);
    const ungated = promising.filter((f) => !f.text.includes('from "@/config/programs"'));
    expect(ungated.map((f) => f.name)).toEqual([]);
  });

  it("no longer says a gift card can be bought online or that ordering earns points", () => {
    const offenders = files.filter((f) => FALSE_CLAIMS.some((p) => p.test(f.text)));
    expect(offenders.map((f) => f.name)).toEqual([]);
  });

  it('lets the order sheet say "earn points" only through the switch', () => {
    const sheet = files.find((f) => f.name === "components/layout/order-sheet.tsx")!.text;
    expect(sheet.match(/earn points/g)).toHaveLength(1);
    expect(sheet).toMatch(
      /directOrdersEarnPoints\(\)\s*\? t\("Best price · earn points", "Meilleur prix · gagnez des points"\)\s*: t\("Best price", "Meilleur prix"\)/,
    );
  });

  it("shows no invented points balance in the signed-in account", () => {
    const dashboard = files.find((f) => f.name === "components/account/member-dashboard.tsx")!.text;
    expect(dashboard).toContain('from "@/config/programs"');
    expect(dashboard).toContain(
      "PPP Rewards is not active yet. No points are being earned or tracked.",
    );
    expect(dashboard).toContain("Gift-card purchases are not available online yet.");
  });
});

describe("support answers and assistant knowledge follow the switch", () => {
  afterEach(() => {
    vi.doUnmock("./programs");
    vi.doUnmock("@/config/programs");
    vi.resetModules();
  });

  async function load(active: ProgramId[]) {
    vi.resetModules();
    const mock = async () => {
      const actual = await vi.importActual<typeof import("./programs")>("./programs");
      const on = (id: ProgramId): ResolvedProgram => ({
        id,
        active: true,
        approval: { approvedBy: "Test owner", approvedOn: "2026-12-31", evidence: "test fixture" },
        content: {
          intro: { en: "fixture", fr: "fixture", es: "fixture" },
          steps: [{ en: "fixture", fr: "fixture", es: "fixture" }],
          terms: [{ en: "fixture", fr: "fixture", es: "fixture" }],
        },
      });
      return {
        ...actual,
        // Set here for both states, so these tests hold whatever the shipped switch says.
        programState: (id: ProgramId): ResolvedProgram =>
          active.includes(id) ? on(id) : { id, active: false, reason: "switched_off" },
      };
    };
    vi.doMock("@/config/programs", mock);
    const { faqEntries } = await import("@/data/support");
    const { knowledgeFacts } = await import("@/knowledge");
    return {
      faq: (id: string) => faqEntries.find((entry) => entry.id === id)!,
      fact: (id: string) => knowledgeFacts.find((fact) => fact.id === id)!,
    };
  }

  it("switch off: says plainly that nothing is earned and nothing is sold here", async () => {
    const { faq, fact } = await load([]);
    expect(faq("rewards-guest").answerEn).toBe(
      "No. PPP does not currently issue or track loyalty points.",
    );
    expect(faq("rewards-guest").answerFr).toBe(
      "Non. PPP n’attribue et ne comptabilise aucun point de fidélité pour le moment.",
    );
    expect(faq("gift-cards-how").answerEn).toBe(
      "Call your restaurant to check gift card availability and terms. This site does not sell or issue cards.",
    );
    expect(fact("loyalty-status")).toMatchObject({
      en: "PPP rewards are being built. No points are being counted yet, so nothing is being lost while you wait.",
      href: "/account",
    });
  });

  it("switch on (test fixture): points customers to the program pages and states no rule", async () => {
    const { faq, fact } = await load(["rewards", "giftCards"]);
    expect(faq("rewards-guest").answerEn).toBe(
      "The PPP Rewards page explains who earns points and how.",
    );
    expect(faq("rewards-guest").answerFr).toBe(
      "La page des récompenses PPP explique qui accumule des points et comment.",
    );
    // Still true with gift cards active: the site itself never sells or issues a card.
    expect(faq("gift-cards-how").answerEn).toBe(
      "The gift cards page explains how PPP gift cards work. This site does not sell or issue cards.",
    );
    expect(faq("gift-cards-how").answerFr).toContain("Le site ne vend et ne délivre aucune carte.");
    expect(fact("loyalty-status")).toMatchObject({
      en: "PPP Rewards is active. The rewards page explains how it works.",
      fr: "Les récompenses PPP sont actives. La page des récompenses explique leur fonctionnement.",
      es: "PPP Rewards está activo. La página de recompensas explica cómo funciona.",
      href: "/rewards",
    });
  });

  it("switches the two programs independently", async () => {
    const { faq, fact } = await load(["giftCards"]);
    expect(faq("rewards-guest").answerEn).toContain("does not currently issue or track");
    expect(faq("gift-cards-how").answerEn).toContain("The gift cards page explains");
    expect(fact("loyalty-status").href).toBe("/account");
  });
});
