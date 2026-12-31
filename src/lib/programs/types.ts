/**
 * Shapes shared by the server-side readiness check and the internal readiness screen.
 * Types only: safe to import from a browser bundle.
 */
import type { ProgramId, ProgramOffReason } from "@/config/programs";

/** Which Clover merchant a server is wired to, by fingerprint. Never an id. */
export type MerchantLock = "on2go" | "dormant" | "other" | "not_set";

export interface ProgramReadiness {
  /** Name of the approved merchant. Never an id. */
  merchantLabel: string;
  merchantLock: MerchantLock;
  cloverEnvironment: "sandbox" | "production";
  /** The server is the production On2GO.CA merchant: required before any program is switched on. */
  serverOnApprovedMerchant: boolean;
  /** PPP customer accounts are open (`backendEnabled`). */
  accountsOpen: boolean;
  /** A PPP account shows a points balance (needs the TAKATAK sign-in and the balance bridge). */
  accountShowsRewards: boolean;
  programs: Array<{
    id: ProgramId;
    publicPath: string;
    /** What the site's switch says today. */
    active: boolean;
    reason: ProgramOffReason | null;
  }>;
}
