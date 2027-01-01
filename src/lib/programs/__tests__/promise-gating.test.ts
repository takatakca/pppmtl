import { describe, expect, it } from "vitest";
import { QUESTIONS, findPromises, promisesIn } from "./promise-gating";

/**
 * Statement by statement, not file by file: every text that promises points, rewards or the sale of a gift
 * card must sit in the branch of a condition on the switch that is taken only when the switch says yes.
 * A file that reads the switch for one sentence and promises something else beside it fails here.
 */
const all = findPromises();

describe("every promise sits behind the switch, statement by statement", () => {
  it("finds the promises the site makes once a program runs", () => {
    const texts = all.map((entry) => entry.text);
    expect(texts).toContain("Keep your points");
    expect(texts).toContain("Keep your rewards");
    expect(texts).toContain("Get your PPP points.");
    expect(texts).toContain("Best price · earn points");
    expect(texts).toContain("Meilleur prix · gagnez des points");
    expect(all.length).toBeGreaterThanOrEqual(20);
  });

  it("lets none of them show unless the switch says yes", () => {
    const loose = all
      .filter((entry) => !entry.gated && !entry.question)
      .map((entry) => `${entry.file}: ${entry.text}`);
    expect(loose).toEqual([]);
  });

  it("keeps the list of plain questions exact", () => {
    const asked = all.filter((entry) => !entry.gated && entry.question);
    expect(asked.map((entry) => entry.text).sort()).toEqual(Object.values(QUESTIONS).flat().sort());
  });

  it("covers every file that promises something", () => {
    expect(Array.from(new Set(all.map((entry) => entry.file))).sort()).toEqual([
      "components/account/auth-shell.tsx",
      "components/account/signed-out-hero.tsx",
      "components/auth/identity-gate.tsx",
      "components/home/account-module.tsx",
      "components/layout/order-sheet.tsx",
      "data/support.ts",
      "routes/account_.sign-up.tsx",
    ]);
  });
});

describe("the check itself", () => {
  const check = (code: string) => promisesIn({ name: "probe.tsx", text: code });

  it("accepts a promise in the yes branch of the switch", () => {
    const code = `const a = accountShowsRewards() ? t("Keep your points", "Conservez vos points") : "";`;
    expect(check(code).map((entry) => entry.gated)).toEqual([true, true]);
  });

  it("accepts one behind a name the file gives to the switch", () => {
    const code = `const on = programState("rewards").active;\nconst a = on && "Earn points today";`;
    expect(check(code).map((entry) => entry.gated)).toEqual([true]);
  });

  it("refuses a promise with no condition", () => {
    expect(check(`const a = "Keep your points";`).map((entry) => entry.gated)).toEqual([false]);
  });

  it("refuses a promise in the no branch", () => {
    const code = `const a = accountShowsRewards() ? "" : "Keep your points";`;
    expect(check(code).map((entry) => entry.gated)).toEqual([false]);
  });

  it("refuses a promise behind a condition that is not the switch", () => {
    const code = `const a = signedIn ? "Keep your points" : "";`;
    expect(check(code).map((entry) => entry.gated)).toEqual([false]);
  });

  it("refuses the sale of a gift card with no condition, in three languages", () => {
    const code = [
      `const a = "Buy a gift card online";`,
      `const b = "Achetez une carte-cadeau";`,
      `const c = "Compra una tarjeta de regalo";`,
    ].join("\n");
    expect(check(code).map((entry) => entry.gated)).toEqual([false, false, false]);
  });

  it("does not take a sentence that says a sale is unavailable for an offer", () => {
    const code = [
      `const a = "Gift-card purchases are not available online yet.";`,
      `const b = "La compra de tarjetas de regalo en línea aún no está disponible.";`,
      `const c = "No points are being earned or tracked.";`,
    ].join("\n");
    expect(check(code)).toEqual([]);
  });
});
