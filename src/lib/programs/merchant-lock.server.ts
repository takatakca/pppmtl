/**
 * Is this server wired to the On2GO.CA Clover merchant? SERVER ONLY.
 *
 * PPP Rewards and PPP gift cards are approved for one Clover merchant, On2GO.CA, and no other
 * (`src/config/programs.ts`). This file answers one read-only question for the internal readiness screen:
 * which merchant does this server's `CLOVER_MERCHANT_ID` point at?
 *
 * The repository is public, so no merchant id is written here. Two salted SHA-256 fingerprints are kept
 * instead: the approved On2GO.CA merchant and the dormant On2GO.ca merchant that must never be used. Both come
 * from the owner's own deployment notes (REW4RD DEPLOY.md, section 5.1). To change the approved merchant, the
 * owner replaces a fingerprint in a reviewed change:
 *
 *   node -e 'const c=require("node:crypto");console.log(c.createHash("sha256").update("ppp-programs-merchant-v1:"+process.argv[1].trim().toUpperCase()).digest("hex"))' <merchant id>
 *
 * Nothing here calls Clover, writes anything or returns the merchant id.
 */
import { createHash } from "node:crypto";
import {
  ACCOUNT_REWARDS_CONNECTED,
  PROGRAM_MERCHANT_LABEL,
  programState,
  type ProgramId,
} from "@/config/programs";
import type { MerchantLock, ProgramReadiness } from "./types";

export type { MerchantLock, ProgramReadiness } from "./types";

export interface MerchantFingerprints {
  /** The merchant the programs are approved for. */
  approved: string;
  /** A merchant that must never be used for the programs. */
  neverUse: string;
}

const FINGERPRINT_SALT = "ppp-programs-merchant-v1:";

export const PINNED_MERCHANT_FINGERPRINTS: MerchantFingerprints = {
  approved: "f2c6112a5de2bba599df837ac25e59e9bc9a606bfdba225fc55777516461a626",
  neverUse: "2ff82d280b8f7166f295ee77e39dad01b7e689d744675fbbf96d54c7d1e69cfb",
};

export function merchantFingerprint(merchantId: string): string {
  return createHash("sha256")
    .update(`${FINGERPRINT_SALT}${merchantId.trim().toUpperCase()}`)
    .digest("hex");
}

/** Which merchant a server is wired to. Unknown merchants are "other": never treated as approved. */
export function classifyMerchant(
  merchantId: string | undefined,
  fingerprints: MerchantFingerprints = PINNED_MERCHANT_FINGERPRINTS,
): MerchantLock {
  if (!merchantId || merchantId.trim().length === 0) return "not_set";
  const fingerprint = merchantFingerprint(merchantId);
  // The never-use check comes first: if both fingerprints were ever the same, the answer stays "do not use".
  if (fingerprint === fingerprints.neverUse) return "dormant";
  if (fingerprint === fingerprints.approved) return "on2go";
  return "other";
}

const PUBLIC_PATHS: Record<ProgramId, string> = {
  rewards: "/rewards",
  giftCards: "/gift-cards",
};

/** Pure: the same inputs always give the same answer, so every case is tested without a server. */
export function programReadiness(input: {
  merchantId: string | undefined;
  cloverEnvironment: "sandbox" | "production";
  accountsOpen: boolean;
  fingerprints?: MerchantFingerprints;
}): ProgramReadiness {
  const merchantLock = classifyMerchant(input.merchantId, input.fingerprints);
  const rewards = programState("rewards");
  return {
    merchantLabel: PROGRAM_MERCHANT_LABEL,
    merchantLock,
    cloverEnvironment: input.cloverEnvironment,
    serverOnApprovedMerchant: merchantLock === "on2go" && input.cloverEnvironment === "production",
    accountsOpen: input.accountsOpen,
    accountShowsRewards: ACCOUNT_REWARDS_CONNECTED && input.accountsOpen && rewards.active,
    programs: (Object.keys(PUBLIC_PATHS) as ProgramId[]).map((id) => {
      const state = programState(id);
      return {
        id,
        publicPath: PUBLIC_PATHS[id],
        active: state.active,
        reason: state.active ? null : state.reason,
      };
    }),
  };
}

/** Reads this server's own settings. Presence and fingerprints only: no value leaves the server. */
export async function currentProgramReadiness(): Promise<ProgramReadiness> {
  const { cloverEnvironment, cloverMerchantId } =
    await import("@/lib/integration/providers/clover/config.server");
  const { backendEnabled } = await import("@/lib/customer/repositories");
  return programReadiness({
    merchantId: cloverMerchantId(),
    cloverEnvironment: cloverEnvironment(),
    accountsOpen: backendEnabled,
  });
}
