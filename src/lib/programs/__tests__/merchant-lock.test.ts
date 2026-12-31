import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  PINNED_MERCHANT_FINGERPRINTS,
  classifyMerchant,
  merchantFingerprint,
  programReadiness,
  type MerchantFingerprints,
} from "../merchant-lock.server";

const source = readFileSync(new URL("../merchant-lock.server.ts", import.meta.url), "utf8");

// Invented ids, in the shape of a Clover merchant id. No real merchant is named in this repository.
const APPROVED_ID = "TESTAPPROVED1";
const DORMANT_ID = "TESTD0RMANT01";
const fixture: MerchantFingerprints = {
  approved: merchantFingerprint(APPROVED_ID),
  neverUse: merchantFingerprint(DORMANT_ID),
};

describe("merchant fingerprints", () => {
  it("is a salted SHA-256, stable across spaces and letter case", () => {
    expect(merchantFingerprint(APPROVED_ID)).toMatch(/^[a-f0-9]{64}$/);
    expect(merchantFingerprint(` ${APPROVED_ID.toLowerCase()}\n`)).toBe(
      merchantFingerprint(APPROVED_ID),
    );
    expect(merchantFingerprint(APPROVED_ID)).not.toBe(merchantFingerprint(DORMANT_ID));
  });

  it("pins two different fingerprints and no merchant id", () => {
    expect(PINNED_MERCHANT_FINGERPRINTS.approved).toMatch(/^[a-f0-9]{64}$/);
    expect(PINNED_MERCHANT_FINGERPRINTS.neverUse).toMatch(/^[a-f0-9]{64}$/);
    expect(PINNED_MERCHANT_FINGERPRINTS.approved).not.toBe(PINNED_MERCHANT_FINGERPRINTS.neverUse);
    // 13 capitals and digits is the shape of a Clover merchant id: none may be written in the file.
    expect(source).not.toMatch(/\b[A-Z0-9]{13}\b/);
  });
});

describe("classifyMerchant", () => {
  it("knows the approved merchant and the one that must never be used", () => {
    expect(classifyMerchant(APPROVED_ID, fixture)).toBe("on2go");
    expect(classifyMerchant(DORMANT_ID, fixture)).toBe("dormant");
  });

  it("treats every other merchant as not approved", () => {
    expect(classifyMerchant("SOMEOTHERSHOP", fixture)).toBe("other");
    expect(classifyMerchant(`${APPROVED_ID}X`, fixture)).toBe("other");
    // Invented ids are not the pinned merchants either.
    expect(classifyMerchant(APPROVED_ID)).toBe("other");
    expect(classifyMerchant(DORMANT_ID)).toBe("other");
  });

  it.each([undefined, "", "   "])("reports a missing merchant (%j)", (merchantId) => {
    expect(classifyMerchant(merchantId, fixture)).toBe("not_set");
  });

  it("answers never-use first if the two fingerprints were ever the same", () => {
    const same = { approved: fixture.approved, neverUse: fixture.approved };
    expect(classifyMerchant(APPROVED_ID, same)).toBe("dormant");
  });
});

describe("programReadiness", () => {
  const on = (merchantId: string | undefined, cloverEnvironment: "sandbox" | "production") =>
    programReadiness({ merchantId, cloverEnvironment, accountsOpen: false, fingerprints: fixture });

  it("is ready only on the production On2GO.CA merchant", () => {
    expect(on(APPROVED_ID, "production")).toMatchObject({
      merchantLabel: "On2GO.CA",
      merchantLock: "on2go",
      serverOnApprovedMerchant: true,
    });
    expect(on(APPROVED_ID, "sandbox").serverOnApprovedMerchant).toBe(false);
    expect(on(DORMANT_ID, "production")).toMatchObject({
      merchantLock: "dormant",
      serverOnApprovedMerchant: false,
    });
    expect(on("SOMEOTHERSHOP", "production")).toMatchObject({
      merchantLock: "other",
      serverOnApprovedMerchant: false,
    });
    expect(on(undefined, "production")).toMatchObject({
      merchantLock: "not_set",
      serverOnApprovedMerchant: false,
    });
  });

  it("reports the shipped switch: both programs off, no points in an account", () => {
    const readiness = on(APPROVED_ID, "production");
    expect(readiness.programs).toEqual([
      { id: "rewards", publicPath: "/rewards", active: false, reason: "switched_off" },
      { id: "giftCards", publicPath: "/gift-cards", active: false, reason: "switched_off" },
    ]);
    expect(readiness.accountsOpen).toBe(false);
    expect(readiness.accountShowsRewards).toBe(false);
  });

  it("never returns the merchant id it was given", () => {
    expect(JSON.stringify(on(APPROVED_ID, "production"))).not.toContain(APPROVED_ID);
    expect(JSON.stringify(on(DORMANT_ID, "production"))).not.toContain(DORMANT_ID);
  });
});
