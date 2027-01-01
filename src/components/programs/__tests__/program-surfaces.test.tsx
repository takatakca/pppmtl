import type { ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { ProgramId, ResolvedProgram } from "@/config/programs";
import { Route as RewardsRoute } from "@/routes/rewards";
import { Route as GiftCardsRoute } from "@/routes/gift-cards";
import { Route as SignUpRoute } from "@/routes/account_.sign-up";
import { Rewards as HomeRewards } from "@/components/home/rewards";
import { AccountModule } from "@/components/home/account-module";
import { SignedOutHero } from "@/components/account/signed-out-hero";
import { AuthShell } from "@/components/account/auth-shell";
import { MemberDashboard } from "@/components/account/member-dashboard";
import { GiftCardBlock } from "@/components/home/gift-card-block";
import { IdentityGate } from "@/components/auth/identity-gate";
import type { RestaurantCustomer } from "@/lib/customer/types";
import { READER_STATEMENTS } from "@/lib/programs/__tests__/reviewed-texts";

/**
 * Every customer-facing statement about PPP Rewards and gift cards, rendered with the switch OFF and with it
 * ON. Both states are set here, so these tests hold whatever the shipped switch says; the shipped state itself
 * is pinned in `src/config/programs.test.ts`. The ON wording is invented for the test, not an approved program.
 */

const locale = vi.hoisted(() => ({ index: 0 }));
const programs = vi.hoisted(() => ({
  rewards: null as unknown,
  giftCards: null as unknown,
  pointsInAccount: false,
}));

vi.mock("@/config/programs", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/config/programs")>();
  return {
    ...actual,
    // Off unless a test switches a program on: independent of the shipped switch.
    programState: (id: ProgramId): ResolvedProgram =>
      (programs[id] as ResolvedProgram | null) ?? { id, active: false, reason: "switched_off" },
    accountShowsRewards: () => programs.pointsInAccount,
  };
});
vi.mock("@tanstack/react-router", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@tanstack/react-router")>()),
  Link: ({ to, children }: { to: string; children: ReactNode }) => <a href={to}>{children}</a>,
}));
vi.mock("@/components/layout/ppp-header", () => ({ PPPHeader: () => null }));
vi.mock("@/components/layout/ppp-footer", () => ({ PPPFooter: () => null }));
vi.mock("@/components/layout/location-sheet", () => ({ LocationSheet: () => null }));
vi.mock("@/components/layout/order-sheet", () => ({ OrderSheet: () => null }));
vi.mock("@/components/layout/mobile-order-bar", () => ({ MobileOrderBar: () => null }));
vi.mock("@/components/search/search-overlay", () => ({ SearchOverlay: () => null }));
vi.mock("@/components/brand/ppp-logo", () => ({ PPPLogo: () => null }));
vi.mock("@/components/auth/google-button", () => ({ GoogleButton: () => null }));
vi.mock("@/components/motion/reveal", () => ({
  Reveal: ({ children }: { children: ReactNode }) => <div>{children}</div>,
  usePrefersReducedMotion: () => true,
}));
// Accounts open, so the homepage account block renders and its perks can be checked.
vi.mock("@/lib/customer/repositories", () => ({ backendEnabled: true, authRepository: {} }));
vi.mock("@/context/ppp-store", () => ({
  usePPP: () => ({
    // Same rule as the real helper: a screen without Spanish falls back to English.
    t: (...choices: Array<string | undefined>) => choices[locale.index] ?? choices[0],
    tr: (key: string) => key,
    openOrderSheet: () => undefined,
    // What the sign-in screen and the signed-in account read besides the texts.
    lang: ["en", "fr", "es"][locale.index],
    locationId: null,
    favourites: [],
    savedAddresses: [],
    removeFavourite: () => undefined,
    removeSavedAddress: () => undefined,
    reorderToCart: () => undefined,
  }),
}));
// The signed-in account only needs a way to sign out here.
vi.mock("@/lib/customer/session", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/customer/session")>()),
  useCustomerSession: () => ({ signOut: () => undefined }),
}));

const LOCALES = [
  [0, "English"],
  [1, "français"],
  [2, "español"],
] as const;

const words = (label: string) => ({
  en: `${label} (fixture, English)`,
  fr: `${label} (fixture, français)`,
  es: `${label} (fixture, español)`,
});

/** A signed-in customer with no order, no favourite and no saved address. */
const member = {
  id: "customer-fixture",
  preferredName: "Fixture",
  firstName: null,
  username: null,
  phone: null,
} as unknown as RestaurantCustomer;

/** The frame of the sign-in and sign-up screens, with its list of what an account gives. */
const signInScreen = () =>
  renderToStaticMarkup(
    <AuthShell eyebrow="Account" title="Sign in">
      <p>form</p>
    </AuthShell>,
  );

function activeFixture(id: ProgramId): ResolvedProgram {
  return {
    id,
    active: true,
    approval: { approvedBy: "Test owner", approvedOn: "2026-12-31", evidence: "test fixture" },
    content: {
      intro: words(`${id} intro`),
      steps: [words(`${id} step one`), words(`${id} step two`)],
      terms: [words(`${id} condition`)],
    },
  };
}

async function page(route: { options: { component?: unknown } }): Promise<string> {
  const Component = route.options.component as (() => ReactNode) & {
    preload?: () => Promise<void>;
  };
  await Component.preload?.();
  return renderToStaticMarkup(<Component />);
}

function description(route: { options: { head?: unknown } }): { name: string; og: string } {
  const head = (route.options.head as () => { meta: Array<Record<string, string>> })();
  return {
    name: head.meta.find((m) => m["name"] === "description")!["content"]!,
    og: head.meta.find((m) => m["property"] === "og:description")!["content"]!,
  };
}

/** Statements that are only true once a program really runs. */
const POINTS_PROMISE =
  /Keep your points|Conservez vos points|Get your PPP points|Obtenez vos points PPP|earn eligible rewards|start earning|Keep your rewards/;
const CARD_SALE_PROMISE = /buy and send one any time|achetez-en une quand vous voulez/;

beforeEach(() => {
  locale.index = 0;
  programs.rewards = null;
  programs.giftCards = null;
  programs.pointsInAccount = false;
});

describe("switch OFF: every page says the programs are not active", () => {
  it.each([
    [0, "Rewards are on the way", "Points are not being earned or tracked yet"],
    [1, "Les récompenses s&#x27;en viennent", "Aucun point n&#x27;est accumulé ni comptabilisé"],
    [2, "Las recompensas vienen pronto", "Todavía no se acumulan ni registran puntos"],
  ] as const)("/rewards, locale %i", async (index, heading, body) => {
    locale.index = index;
    const html = await page(RewardsRoute);
    expect(html).toContain(heading);
    expect(html).toContain(body);
    expect(html).not.toMatch(
      /How PPP Rewards works|How it works|Comment ça fonctionne|Cómo funciona/,
    );
    expect(html).toContain('href="/menu"');
    expect(html).toContain('href="/offers"');
  });

  it.each([
    [
      0,
      "Online purchase and delivery are not active yet",
      "Preview only. No payment is collected and no gift card is sent.",
    ],
    [
      1,
      "L’achat et l’envoi en ligne ne sont pas encore actifs",
      "Aperçu seulement. Aucun paiement n’est perçu et aucune carte n’est envoyée.",
    ],
  ] as const)("/gift-cards, locale %i", async (index, hero, preview) => {
    locale.index = index;
    const html = await page(GiftCardsRoute);
    expect(html).toContain(hero);
    expect(html).toContain(preview);
    expect(html).not.toMatch(/How it works|Comment ça fonctionne/);
    // A preview, never a sale: no form to submit and no pay or buy button.
    expect(html).not.toMatch(/<form|type="submit"/);
    expect(html).toContain('href="tel:');
  });

  it("keeps the search descriptions that say so", () => {
    expect(description(RewardsRoute)).toEqual({
      name: "Learn about PPP Rewards. The loyalty program is being prepared and points are not active yet. Browse the real PPP menu and current offers.",
      og: "PPP Rewards is being prepared; points and sign-up are not active yet.",
    });
    expect(description(GiftCardsRoute)).toEqual({
      name: "Preview PPP Pizzeria NDG gift cards. Online checkout is not yet available; contact the restaurant to confirm current purchase and redemption options.",
      og: "PPP Pizzeria gift-card preview and restaurant purchase information.",
    });
  });

  it.each([
    [
      0,
      "are coming.",
      "Points are not being earned or tracked yet",
      "online purchase is not available yet",
    ],
    [
      1,
      "s&#x27;en viennent.",
      "Aucun point n&#x27;est actuellement accumulé ou comptabilisé",
      "l&#x27;achat en ligne n&#x27;est pas encore disponible",
    ],
    [
      2,
      "llegan pronto.",
      "Todavía no se acumulan ni registran puntos",
      "online purchase is not available yet",
    ],
  ] as const)("home block, locale %i", (index, heading, body, giftCards) => {
    locale.index = index;
    const html = renderToStaticMarkup(<HomeRewards />);
    expect(html).toContain(heading);
    expect(html).toContain(body);
    expect(html).toContain(giftCards);
    expect(html).not.toMatch(/are here\.|sont là\.|ya están aquí\./);
  });

  it.each([0, 1] as const)(
    "/account for a visitor promises no points and no card sale, locale %i",
    (index) => {
      locale.index = index;
      const html = renderToStaticMarkup(<SignedOutHero accountsAvailable={false} />);
      expect(html).not.toMatch(POINTS_PROMISE);
      expect(html).not.toMatch(CARD_SALE_PROMISE);
      expect(html).toContain(
        index === 0
          ? "Gift cards are not sold on this site yet. Ask the restaurant about current options."
          : "Les cartes-cadeaux ne sont pas encore vendues sur ce site.",
      );
      expect(html).toContain('href="/gift-cards"');
      // Three real perks fill three columns: no empty fourth box.
      expect(html.match(/food-pop/g)).toHaveLength(3);
      expect(html).toContain("xl:grid-cols-3");
    },
  );

  it.each(LOCALES)(
    "sign-in screen lists no points among what an account gives, locale %i (%s)",
    (index) => {
      locale.index = index;
      const html = signInScreen();
      // This screen has no Spanish: a Spanish visitor reads the English.
      expect(html).toContain(index === 1 ? "Commandez plus vite" : "Order faster");
      expect(html).not.toMatch(POINTS_PROMISE);
    },
  );

  it.each([
    [
      0,
      "PPP Rewards is not active yet. No points are being earned or tracked.",
      "Gift-card purchases are not available online yet.",
    ],
    [
      1,
      "Les récompenses PPP ne sont pas encore actives.",
      "L’achat des cartes-cadeaux en ligne n’est pas encore disponible.",
    ],
    [
      2,
      "PPP Rewards aún no está activo. Todavía no se acumulan ni registran puntos.",
      "La compra de tarjetas de regalo en línea aún no está disponible.",
    ],
  ] as const)(
    "signed-in account shows no points and sells no card, locale %i",
    (index, rewards, giftCards) => {
      locale.index = index;
      const html = renderToStaticMarkup(<MemberDashboard customer={member} />);
      expect(html).toContain(rewards);
      expect(html).toContain(giftCards);
      expect(html).not.toMatch(POINTS_PROMISE);
      expect(html).not.toMatch(CARD_SALE_PROMISE);
    },
  );

  it.each([
    [
      0,
      "Order faster, save favourites, reorder past meals, save delivery addresses and get member offers.",
    ],
    [
      1,
      "Commandez plus vite, enregistrez vos favoris, recommandez vos repas, sauvegardez vos adresses et recevez les offres membres.",
    ],
  ] as const)(
    "sign-up page names no rewards in what an account gives, locale %i",
    async (index, intro) => {
      locale.index = index;
      const html = await page(SignUpRoute);
      expect(html).toContain(intro);
      expect(html).not.toMatch(POINTS_PROMISE);
      expect(html).not.toMatch(/keep your rewards|conservez vos points/i);
    },
  );

  it("checkout sign-in step and homepage account block promise no points in French either", () => {
    locale.index = 1;
    const gate = renderToStaticMarkup(<IdentityGate />);
    expect(gate).toContain("Connectez-vous ou commandez sans compte.");
    expect(gate).not.toMatch(POINTS_PROMISE);
    expect(gate).not.toMatch(/gagner des récompenses/);
    const account = renderToStaticMarkup(<AccountModule />);
    expect(account).toContain("Adresses enregistrées");
    expect(account).not.toMatch(POINTS_PROMISE);
  });

  it("checkout sign-in step, homepage account block and sign-up page promise no points", () => {
    expect(renderToStaticMarkup(<IdentityGate />)).not.toMatch(POINTS_PROMISE);
    expect(renderToStaticMarkup(<IdentityGate />)).toContain("Sign in or check out as a guest.");
    const account = renderToStaticMarkup(<AccountModule />);
    expect(account).toContain("Order faster");
    expect(account).not.toMatch(POINTS_PROMISE);
    expect(description(SignUpRoute)).toEqual({
      name: "Create a PPP account to order faster, save favourites and reorder past meals at PPP Pizzeria Montreal in Notre-Dame-de-Grâce.",
      og: "Order faster and save favourites.",
    });
  });
});

describe("switch ON (test fixture): pages show the owner's wording and nothing else changes hands", () => {
  beforeEach(() => {
    programs.rewards = activeFixture("rewards");
    programs.giftCards = activeFixture("giftCards");
  });

  it.each(LOCALES)(
    "/rewards shows the approved wording, locale %i (%s)",
    async (index, language) => {
      locale.index = index;
      const html = await page(RewardsRoute);
      for (const part of ["intro", "step one", "step two", "condition"]) {
        expect(html).toContain(`rewards ${part} (fixture, ${language})`);
      }
      expect(html).not.toMatch(/on the way|s&#x27;en viennent|vienen pronto/);
      expect(html).not.toMatch(/not being earned|n&#x27;est accumulé|no se acumulan/);
      // The steps keep the owner's order.
      expect(html.indexOf("rewards step one")).toBeLessThan(html.indexOf("rewards step two"));
    },
  );

  it.each(LOCALES)(
    "/gift-cards shows the approved wording and stays a preview, locale %i (%s)",
    async (index, language) => {
      locale.index = index;
      const html = await page(GiftCardsRoute);
      for (const part of ["intro", "step one", "step two", "condition"]) {
        expect(html).toContain(`giftCards ${part} (fixture, ${language})`);
      }
      expect(html).not.toMatch(/not active yet|ne sont pas encore actifs/);
      // The site still sells nothing: the preview notice stays and there is still nothing to submit.
      expect(html).toMatch(
        /Preview only\. No payment is collected|Aperçu seulement\. Aucun paiement n’est perçu/,
      );
      expect(html).not.toMatch(/<form|type="submit"/);
      expect(html).toContain('href="tel:');
    },
  );

  it("gives search engines the approved introduction", () => {
    expect(description(RewardsRoute)).toEqual({
      name: "rewards intro (fixture, English)",
      og: "rewards intro (fixture, English)",
    });
    expect(description(GiftCardsRoute)).toEqual({
      name: "giftCards intro (fixture, English)",
      og: "giftCards intro (fixture, English)",
    });
  });

  it.each(LOCALES)("home block, locale %i (%s)", (index, language) => {
    locale.index = index;
    const html = renderToStaticMarkup(<HomeRewards />);
    expect(html).toContain(`rewards intro (fixture, ${language})`);
    expect(html).toMatch(/are here\.|sont là\.|ya están aquí\./);
    expect(html).toMatch(
      /PPP gift cards are available|Les cartes-cadeaux PPP sont offertes|Las tarjetas de regalo PPP están disponibles/,
    );
    expect(html).not.toMatch(/are coming\.|not being earned|not available yet/);
  });

  it.each([
    [0, "PPP Rewards is active. Your points are not shown in this account yet"],
    [1, "Les récompenses PPP sont actives. Vos points ne sont pas encore affichés dans ce compte"],
    [2, "PPP Rewards está activo. Tus puntos todavía no se muestran en esta cuenta"],
  ] as const)(
    "signed-in account says the program runs and still shows no balance, locale %i",
    (index, running) => {
      locale.index = index;
      const html = renderToStaticMarkup(<MemberDashboard customer={member} />);
      expect(html).toContain(running);
      expect(html).not.toMatch(/not active yet|pas encore actives|aún no está activo/);
      expect(html).not.toMatch(POINTS_PROMISE);
      // Buying a card online is a separate feature: the account still says it is not available.
      expect(html).toMatch(
        /Gift-card purchases are not available online yet|cartes-cadeaux en ligne n’est pas encore disponible|tarjetas de regalo en línea aún no está disponible/,
      );
    },
  );

  it("still promises no points in an account: that needs the balance bridge, not just the program", () => {
    const visitor = renderToStaticMarkup(<SignedOutHero accountsAvailable={false} />);
    expect(visitor).toContain("PPP gift cards don&#x27;t need an account. See how they work.");
    expect(visitor).not.toMatch(POINTS_PROMISE);
    expect(visitor).not.toMatch(CARD_SALE_PROMISE);
    expect(renderToStaticMarkup(<IdentityGate />)).not.toMatch(POINTS_PROMISE);
    expect(renderToStaticMarkup(<AccountModule />)).not.toMatch(POINTS_PROMISE);
    expect(signInScreen()).not.toMatch(POINTS_PROMISE);
    expect(description(SignUpRoute).name).not.toMatch(/rewards/i);
  });

  it("names points in an account only once accounts really carry them", async () => {
    programs.pointsInAccount = true;
    const visitor = renderToStaticMarkup(<SignedOutHero accountsAvailable />);
    expect(visitor).toContain("Keep your points");
    expect(visitor.match(/food-pop/g)).toHaveLength(4);
    expect(visitor).toContain("xl:grid-cols-4");
    expect(renderToStaticMarkup(<IdentityGate />)).toContain("Get your PPP points.");
    expect(renderToStaticMarkup(<AccountModule />)).toContain("Keep your rewards");
    expect(signInScreen()).toContain("Keep your rewards");
    expect(description(SignUpRoute).og).toBe(
      "Order faster, save favourites and keep your PPP rewards.",
    );
    expect(await page(SignUpRoute)).toContain("reorder past meals, keep your rewards, save");
    locale.index = 1;
    expect(renderToStaticMarkup(<SignedOutHero accountsAvailable />)).toContain(
      "Conservez vos points",
    );
    expect(renderToStaticMarkup(<IdentityGate />)).toContain("Obtenez vos points PPP.");
    expect(renderToStaticMarkup(<AccountModule />)).toContain("Conservez vos points");
    expect(signInScreen()).toContain("Conservez vos points");
    expect(await page(SignUpRoute)).toContain("recommandez vos repas, conservez vos points,");
  });
});

describe("the two programs are switched independently", () => {
  it("rewards on, gift cards off", async () => {
    programs.rewards = activeFixture("rewards");
    expect(await page(RewardsRoute)).toContain("rewards intro (fixture, English)");
    const giftCards = await page(GiftCardsRoute);
    expect(giftCards).toContain("Online purchase and delivery are not active yet");
    expect(giftCards).not.toContain("fixture");
    const home = renderToStaticMarkup(<HomeRewards />);
    expect(home).toContain("are here.");
    expect(home).toContain("online purchase is not available yet");
  });

  it("gift cards on, rewards off", async () => {
    programs.giftCards = activeFixture("giftCards");
    expect(await page(GiftCardsRoute)).toContain("giftCards intro (fixture, English)");
    const rewards = await page(RewardsRoute);
    expect(rewards).toContain("Rewards are on the way");
    expect(rewards).not.toContain("fixture");
    const home = renderToStaticMarkup(<HomeRewards />);
    expect(home).toContain("are coming.");
    expect(home).toContain("PPP gift cards are available");
  });
});

/**
 * One statement does not follow the switch yet: the gift-card tile of the home page. It is pinned as it is.
 * Whether it stays, or is hidden while gift cards are off, is the owner's ruling (the package, section 3);
 * change this test together with that ruling.
 */
describe("the home gift-card tile says the same whatever the switch says", () => {
  it.each(LOCALES)("gift cards off and on, locale %i (%s)", (index) => {
    locale.index = index;
    const off = renderToStaticMarkup(<GiftCardBlock />);
    programs.giftCards = activeFixture("giftCards");
    const on = renderToStaticMarkup(<GiftCardBlock />);
    expect(on).toBe(off);
    // The tile has no Spanish: a Spanish visitor reads the English.
    expect(off).toContain(index === 1 ? "Offrez PPP." : "Give PPP.");
    expect(off).toContain('href="/gift-cards"');
  });
});

/**
 * The pins of `reviewed-texts.ts` say under which state the code shows each text; they are read from the
 * code's own conditions. Here every surface is really rendered, in the eight combinations of the three
 * answers of the switch and in the three languages, and no text may show in a state other than its own.
 */
describe("every pinned text shows in its own state and in no other", () => {
  /** A text as React writes it in markup. */
  const inMarkup = (text: string) =>
    text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;");

  /** The texts a page gives to search engines and link previews, written like markup. */
  const headOf = (route: { options: { head?: unknown } }) => {
    const head = (
      route.options.head as () => { meta: Array<Record<string, string | undefined>> }
    )();
    return head.meta
      .flatMap((entry) => [entry["title"], entry["content"]])
      .filter((text): text is string => typeof text === "string")
      .map(inMarkup)
      .join("\n");
  };

  /** Everything each file shows: its markup and, for a page, the texts of its `head`. */
  const SURFACES: Record<string, () => string | Promise<string>> = {
    "components/account/auth-shell.tsx": signInScreen,
    "components/account/member-dashboard.tsx": () =>
      renderToStaticMarkup(<MemberDashboard customer={member} />),
    "components/account/signed-out-hero.tsx": () =>
      renderToStaticMarkup(<SignedOutHero accountsAvailable />),
    "components/auth/identity-gate.tsx": () => renderToStaticMarkup(<IdentityGate />),
    "components/home/account-module.tsx": () => renderToStaticMarkup(<AccountModule />),
    "components/home/rewards.tsx": () => renderToStaticMarkup(<HomeRewards />),
    "routes/account_.sign-up.tsx": async () => (await page(SignUpRoute)) + headOf(SignUpRoute),
    "routes/gift-cards.tsx": async () => (await page(GiftCardsRoute)) + headOf(GiftCardsRoute),
    "routes/rewards.tsx": async () => (await page(RewardsRoute)) + headOf(RewardsRoute),
  };
  /** Files whose own tests set their state: the order sheet, and the two data files loaded afresh. */
  const ELSEWHERE = ["components/layout/order-sheet.tsx", "data/support.ts", "knowledge/index.ts"];

  interface Answers {
    rewards: boolean;
    giftCards: boolean;
    account: boolean;
  }
  const COMBINATIONS: Answers[] = [false, true].flatMap((rewards) =>
    [false, true].flatMap((giftCards) =>
      [false, true].map((account) => ({ rewards, giftCards, account })),
    ),
  );
  /** Does a state hold under these answers? Null: the switch is not asked ("always", "code"). */
  const holds = (state: string, answers: Answers): boolean | null => {
    if (state === "rewards on") return answers.rewards;
    if (state === "rewards off") return !answers.rewards;
    if (state === "gift cards on") return answers.giftCards;
    if (state === "gift cards off") return !answers.giftCards;
    if (state === "points in account") return answers.account;
    if (state === "no points in account") return !answers.account;
    return null;
  };
  const set = (answers: Answers, index: number) => {
    locale.index = index;
    programs.rewards = answers.rewards ? activeFixture("rewards") : null;
    programs.giftCards = answers.giftCards ? activeFixture("giftCards") : null;
    programs.pointsInAccount = answers.account;
  };
  const named = (answers: Answers) =>
    `rewards ${answers.rewards ? "on" : "off"}, gift cards ${answers.giftCards ? "on" : "off"}, ` +
    `points in account ${answers.account ? "yes" : "no"}`;

  it("covers every file the switch decides something in", () => {
    const decided = Object.entries(READER_STATEMENTS)
      .filter(([, byState]) =>
        Object.keys(byState).some((state) => !["always", "code"].includes(state)),
      )
      .map(([name]) => name);
    const covered = [...Object.keys(SURFACES), ...ELSEWHERE];
    expect(decided.filter((name) => !covered.includes(name))).toEqual([]);
  });

  it.each(Object.keys(SURFACES))(
    "%s: nothing shows in a state that is not its own",
    async (name) => {
      const byState = READER_STATEMENTS[name] ?? {};
      const shownElsewhere: string[] = [];
      for (const [index] of LOCALES) {
        for (const answers of COMBINATIONS) {
          set(answers, index);
          const markup = await SURFACES[name]!();
          // A short text can be the start of a longer one that does show: leave those to their own tests.
          const showing = Object.entries(byState)
            .filter(([state]) => holds(state, answers) !== false)
            .flatMap(([, texts]) => texts);
          for (const [state, texts] of Object.entries(byState)) {
            if (holds(state, answers) !== false) continue;
            for (const text of texts) {
              const partOfAnother = showing.some((other) => other.includes(text));
              if (!partOfAnother && markup.includes(inMarkup(text))) {
                shownElsewhere.push(
                  `${named(answers)}, locale ${index}: "${text}" (pinned: ${state})`,
                );
              }
            }
          }
        }
      }
      expect(shownElsewhere).toEqual([]);
    },
  );

  it.each(Object.keys(SURFACES))(
    "%s: each state that holds shows one of its texts",
    async (name) => {
      const byState = READER_STATEMENTS[name] ?? {};
      const silent: string[] = [];
      for (const [index] of LOCALES) {
        for (const answers of COMBINATIONS) {
          set(answers, index);
          const markup = await SURFACES[name]!();
          for (const [state, texts] of Object.entries(byState)) {
            if (holds(state, answers) !== true) continue;
            if (!texts.some((text) => markup.includes(inMarkup(text)))) {
              silent.push(`${named(answers)}, locale ${index}: nothing of "${state}" shows`);
            }
          }
        }
      }
      expect(silent).toEqual([]);
    },
  );
});
