/**
 * PPP REWARDS AND PPP GIFT CARDS — the one switch for what every page may say about them.
 *
 * Owner's order (2026-12-31): both programs are for ONE Clover merchant, On2GO.CA, and no other. That merchant
 * is the single register behind every brand of this app (`brands.ts`: one app, one Clover register, one
 * gift-card system).
 *
 * What this site does for the two programs: it tells customers the truth about them. It never awards a point,
 * never sells or issues a card, never redeems anything and never takes a payment for either one. Points are
 * counted by TAKATAK's LOY4LTY app and gift cards by TAKATAK's REW4RD app, both on the Clover register.
 *
 * Both programs are OFF. While a program is off, every page says so in plain words. To switch one on, the owner
 * fills `approval` and `live` and sets `enabled: true` in ONE reviewed change, after the checks listed in
 * `docs/integrations/rewards-gift-cards.md`. `resolveProgram` refuses anything incomplete, so a half-filled
 * entry keeps the truthful "not active yet" pages.
 *
 * Never write a Clover merchant id in this file: the repository is public. The server compares its own Clover
 * merchant with On2GO.CA in `src/lib/programs/merchant-lock.server.ts`, shown on the internal readiness screen.
 */

/** The only Clover merchant these programs are approved for. A name, never an id. */
export const PROGRAM_MERCHANT_LABEL = "On2GO.CA";

export type ProgramId = "rewards" | "giftCards";

/** Customer-facing words in the three languages of the site. All three are required to go live. */
export interface LocalizedText {
  en: string;
  fr: string;
  es: string;
}

/** The owner's written yes. Without it nothing is shown as active. */
export interface ProgramApproval {
  /** Who approved, e.g. "Matt". */
  approvedBy: string;
  /** Day of the approval, YYYY-MM-DD. */
  approvedOn: string;
  /** Where the written approval is kept (pull request, issue or signed note). Never a secret. */
  evidence: string;
}

/** What customers read once a program is active. Every word here comes from the owner, never from code. */
export interface ProgramLiveContent {
  /** One short paragraph: what the program is. */
  intro: LocalizedText;
  /** How it works, in order. At least one step. */
  steps: LocalizedText[];
  /** The conditions a customer must be able to read first (limits, validity, where it applies). At least one. */
  terms: LocalizedText[];
}

export interface ProgramDefinition {
  id: ProgramId;
  /** Set to true only in the same reviewed change that fills `approval` and `live`. */
  enabled: boolean;
  /** Must stay On2GO.CA. Any other value keeps the program off. */
  merchant: string;
  approval: ProgramApproval | null;
  live: ProgramLiveContent | null;
}

export type ProgramOffReason =
  "switched_off" | "wrong_merchant" | "missing_approval" | "incomplete_content";

export type ResolvedProgram =
  | { id: ProgramId; active: false; reason: ProgramOffReason }
  | { id: ProgramId; active: true; approval: ProgramApproval; content: ProgramLiveContent };

/** THE SWITCH. Both programs are off until the owner's approved change. */
export const programDefinitions: Record<ProgramId, ProgramDefinition> = {
  rewards: {
    id: "rewards",
    enabled: false,
    merchant: PROGRAM_MERCHANT_LABEL,
    approval: null,
    live: null,
  },
  giftCards: {
    id: "giftCards",
    enabled: false,
    merchant: PROGRAM_MERCHANT_LABEL,
    approval: null,
    live: null,
  },
};

/**
 * Do PPP accounts show a points balance? Not yet: it needs the TAKATAK sign-in and the signed balance bridge
 * (`docs/IDENTITY_INTEGRATION.md`). Until this is true, no page promises points "in your account", even when
 * the in-restaurant program is active.
 */
export const ACCOUNT_REWARDS_CONNECTED = false;

/**
 * Does an order placed on this site earn points? Not approved: the rule for web orders (which orders count,
 * how the customer is recognised, what a refund does) is still an open owner decision in
 * `docs/TASK_QUEUE.md` (Rewards / LOY4LTY). Until this is true, no order button says "earn points", even
 * when the program is active.
 */
export const DIRECT_ORDERS_EARN_POINTS = false;

/**
 * Marks that mean "somebody still has to write this". They never reach a customer. Capitals only for the
 * markers: "todo" is an ordinary Spanish word.
 */
const UNFINISHED_MARK = /\b(TODO|TBD|TBA|FIXME|XXX+)\b|\?\?\?/;
const FILLER_TEXT = /lorem ipsum/i;

function written(value: unknown): value is string {
  return (
    typeof value === "string" &&
    value.trim().length > 0 &&
    !UNFINISHED_MARK.test(value) &&
    !FILLER_TEXT.test(value)
  );
}

function writtenInAllLanguages(text: LocalizedText | null | undefined): boolean {
  return Boolean(text) && written(text!.en) && written(text!.fr) && written(text!.es);
}

function realDay(value: unknown): boolean {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const day = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.toISOString().slice(0, 10) === value;
}

function approvalComplete(approval: ProgramApproval | null): approval is ProgramApproval {
  return (
    approval !== null &&
    written(approval.approvedBy) &&
    realDay(approval.approvedOn) &&
    written(approval.evidence)
  );
}

function contentComplete(live: ProgramLiveContent | null): live is ProgramLiveContent {
  return (
    live !== null &&
    writtenInAllLanguages(live.intro) &&
    Array.isArray(live.steps) &&
    live.steps.length > 0 &&
    live.steps.every(writtenInAllLanguages) &&
    Array.isArray(live.terms) &&
    live.terms.length > 0 &&
    live.terms.every(writtenInAllLanguages)
  );
}

/** Fail closed: a program is active only when every part of the owner's approved change is present. */
export function resolveProgram(definition: ProgramDefinition): ResolvedProgram {
  const { id } = definition;
  if (definition.enabled !== true) return { id, active: false, reason: "switched_off" };
  if (definition.merchant !== PROGRAM_MERCHANT_LABEL) {
    return { id, active: false, reason: "wrong_merchant" };
  }
  if (!approvalComplete(definition.approval)) {
    return { id, active: false, reason: "missing_approval" };
  }
  if (!contentComplete(definition.live)) {
    return { id, active: false, reason: "incomplete_content" };
  }
  return { id, active: true, approval: definition.approval, content: definition.live };
}

/** What the site may say about a program. It only changes with a new build of `programDefinitions`. */
export function programState(id: ProgramId): ResolvedProgram {
  return resolveProgram(programDefinitions[id]);
}

/** True only when the program is active AND accounts really carry the balance. */
export function accountShowsRewards(): boolean {
  return ACCOUNT_REWARDS_CONNECTED && programState("rewards").active;
}

/** True only when the program is active AND the owner approved that orders on this site earn points. */
export function directOrdersEarnPoints(): boolean {
  return DIRECT_ORDERS_EARN_POINTS && programState("rewards").active;
}

/** The right language for a customer, with Spanish always present on live content. */
export function inLanguage(
  text: LocalizedText,
  t: (en: string, fr: string, es?: string) => string,
): string {
  return t(text.en, text.fr, text.es);
}
