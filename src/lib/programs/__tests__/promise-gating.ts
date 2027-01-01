import ts from "typescript";
import { SWITCH_FILE, codeFiles, type SourceFile } from "./statement-inventory";

/**
 * Statement by statement, not file by file: finds every text that promises points, rewards or the sale of a
 * gift card, and says whether it sits in the branch of a condition on the switch that is taken only when the
 * switch says yes. The guard test next to this file and the package test both use it.
 */

/** A benefit the site may promise only once a program really runs. English, French and Spanish. */
export const PROMISES = [
  /\b(keep|earn|earns|earning|get|collect|redeem)\b[^.?!]{0,40}\b(points|rewards)\b/i,
  /\b(points|rewards)\b[^.?!]{0,30}\bfollow your account\b/i,
  /\bpoints on every\b/i,
  /\b(conservez|gagnez|gagner|obtenez|accumulez|accumuler|accumule|cumulez|échangez)\b[^.?!]{0,40}\b(points|récompenses)\b/i,
  /\bpoints suivent votre compte\b/i,
  /\b(conserva|conserve|gana|ganar|obtén|obtenga|acumula|acumule|canjea|canjee)\b[^.?!]{0,40}\b(puntos|recompensas)\b/i,
  /\b(buy|send|purchase|order)\b[^.?!]{0,40}\bgift[ -]?cards?\b/i,
  /\bgift[ -]?cards?\b[^.?!]{0,60}\b(buy|send)\b/i,
  /\b(achetez|acheter|envoyez|envoyer|offrez)\b[^.?!]{0,40}\bcartes?[ -]cadeaux?\b/i,
  // "compra una tarjeta" is an offer; "la compra de tarjetas ... no está disponible" is not.
  /\b(comprar|compre|compra (una|tu|tus)|envía|enviar|regala)\b[^.?!]{0,40}\btarjetas? de regalo\b/i,
];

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
  /** In the branch taken only when the switch says yes. */
  gated: boolean;
  /** A pinned question: it asks, it does not promise. */
  question: boolean;
}

/** Names a file gives to what the switch says: `const x = accountShowsRewards()` and the like. */
function switchNames(file: SourceFile): { flags: Set<string>; programs: Set<string> } {
  const names = (pattern: RegExp) =>
    new Set(Array.from(file.text.matchAll(pattern)).map((match) => match[1] ?? ""));
  return {
    flags: names(
      /const (\w+) = (?:accountShowsRewards\(\)|directOrdersEarnPoints\(\)|programState\([^)]*\)\.active)/g,
    ),
    programs: names(/const (\w+) = programState\([^)]*\);/g),
  };
}

/** Every promise of one file, with whether the switch stands in front of it. */
export function promisesIn(file: SourceFile): PromiseText[] {
  const source = ts.createSourceFile(
    file.name,
    file.text,
    ts.ScriptTarget.ES2022,
    true,
    file.name.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const { flags, programs } = switchNames(file);

  /** Does this condition ask the switch, and nothing weaker? */
  const asksSwitch = (condition: ts.Expression): boolean => {
    const text = condition
      .getText(source)
      .replace(/^\((.*)\)$/s, "$1")
      .trim();
    if (/^(accountShowsRewards|directOrdersEarnPoints)\(\)$/.test(text)) return true;
    if (/^programState\([^)]*\)\.active$/.test(text)) return true;
    const program = /^(\w+)\.active$/.exec(text);
    if (program) return programs.has(program[1] ?? "");
    return flags.has(text);
  };
  const saysNo = (condition: ts.Expression): boolean =>
    ts.isPrefixUnaryExpression(condition) &&
    condition.operator === ts.SyntaxKind.ExclamationToken &&
    asksSwitch(condition.operand);

  const gated = (node: ts.Node): boolean => {
    for (let child = node; child.parent !== undefined; child = child.parent) {
      const parent = child.parent;
      if (ts.isConditionalExpression(parent)) {
        if (child === parent.whenTrue && asksSwitch(parent.condition)) return true;
        if (child === parent.whenFalse && saysNo(parent.condition)) return true;
      }
      const isAnd =
        ts.isBinaryExpression(parent) &&
        parent.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken;
      if (isAnd && child === parent.right && asksSwitch(parent.left)) return true;
      if (ts.isIfStatement(parent)) {
        if (child === parent.thenStatement && asksSwitch(parent.expression)) return true;
        if (child === parent.elseStatement && saysNo(parent.expression)) return true;
      }
    }
    return false;
  };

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
      if (PROMISES.some((promise) => promise.test(text))) {
        const question = (QUESTIONS[file.name] ?? []).includes(text);
        found.push({ file: file.name, text, gated: gated(node), question });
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
