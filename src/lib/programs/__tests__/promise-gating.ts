import { SWITCH_FILE, codeFiles, type SourceFile } from "./statement-inventory";
import { ACCOUNT, DIRECT, conditionsOf } from "./switch-conditions";
import ts from "typescript";

/**
 * Statement by statement, not file by file: finds every text that promises points, rewards or the sale of a
 * gift card, and says which questions to the switch stand in front of it. The guard test next to this file
 * and the package test both use it.
 */

/** Points or rewards a customer would get. English, French and Spanish. */
export const POINTS_PROMISES = [
  /\b(keep|earn|earns|earning|get|collect|redeem)\b[^.?!]{0,40}\b(points|rewards)\b/i,
  /\b(points|rewards)\b[^.?!]{0,30}\bfollow your account\b/i,
  /\bpoints on every\b/i,
  /\b(conservez|gagnez|gagner|obtenez|accumulez|accumuler|accumule|cumulez|échangez)\b[^.?!]{0,40}\b(points|récompenses)\b/i,
  /\bpoints suivent votre compte\b/i,
  /\b(conserva|conserve|gana|ganar|obtén|obtenga|acumula|acumule|canjea|canjee)\b[^.?!]{0,40}\b(puntos|recompensas)\b/i,
];

/** The sale of a gift card. English, French and Spanish. */
export const CARD_PROMISES = [
  /\b(buy|send|purchase|order)\b[^.?!]{0,40}\bgift[ -]?cards?\b/i,
  /\bgift[ -]?cards?\b[^.?!]{0,60}\b(buy|send)\b/i,
  /\b(achetez|acheter|envoyez|envoyer|offrez)\b[^.?!]{0,40}\bcartes?[ -]cadeaux?\b/i,
  // "compra una tarjeta" is an offer; "la compra de tarjetas ... no está disponible" is not.
  /\b(comprar|compre|compra (una|tu|tus)|envía|enviar|regala)\b[^.?!]{0,40}\btarjetas? de regalo\b/i,
];

/** A benefit the site may promise only once a program really runs. */
export const PROMISES = [...POINTS_PROMISES, ...CARD_PROMISES];

export type PromiseKind = "points" | "card";

/**
 * The questions to the switch that may stand in front of each kind of promise. Points need the rewards
 * program, or the owner's yes that an account shows them or that an order on this site earns them. The sale
 * of a card needs the gift-card program: a "yes" about rewards does not allow it.
 */
export const RIGHT_QUESTIONS: Record<PromiseKind, string[]> = {
  points: ["rewards", ACCOUNT, DIRECT],
  card: ["giftCards"],
};

/**
 * Texts that match a promise pattern and promise nothing: the question of a help entry whose answer follows
 * the switch. Each is pinned with its file.
 */
export const QUESTIONS: Record<string, string[]> = {
  "data/support.ts": [
    "Can I earn rewards as a guest?",
    "Puis-je accumuler des récompenses en tant qu'invité?",
  ],
};

export interface PromiseText {
  file: string;
  text: string;
  /** What it promises: points, the sale of a card, or both. */
  kinds: PromiseKind[];
  /** The questions to the switch answered "yes" in front of it, outermost first. */
  asks: string[];
  /** In a branch taken only when the switch says yes. */
  gated: boolean;
  /** A pinned question: it asks, it does not promise. */
  question: boolean;
}

/** Every promise of one file, with the questions to the switch that stand in front of it. */
export function promisesIn(file: SourceFile): PromiseText[] {
  const { source, on } = conditionsOf(file);
  const found: PromiseText[] = [];
  const visit = (node: ts.Node): void => {
    if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;
    const isText =
      ts.isStringLiteralLike(node) ||
      ts.isJsxText(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddle(node) ||
      ts.isTemplateTail(node);
    if (isText) {
      const text = node.text.replace(/\s+/g, " ").trim();
      const kinds: PromiseKind[] = [];
      if (POINTS_PROMISES.some((promise) => promise.test(text))) kinds.push("points");
      if (CARD_PROMISES.some((promise) => promise.test(text))) kinds.push("card");
      if (kinds.length > 0) {
        const asks = on(node)
          .filter((condition) => condition.yes)
          .map((condition) => condition.asks);
        const question = (QUESTIONS[file.name] ?? []).includes(text);
        found.push({ file: file.name, text, kinds, asks, gated: asks.length > 0, question });
      }
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return found;
}

/** Every promise in the code of src/, the switch file itself left out. */
export const findPromises = (): PromiseText[] =>
  codeFiles()
    .filter((file) => file.name !== SWITCH_FILE)
    .flatMap(promisesIn);
