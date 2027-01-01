import ts from "typescript";
import { PROGRAM_WORDS, type SourceFile } from "./statement-inventory";

/**
 * Reads the conditions a file puts on the switch of src/config/programs.ts, statement by statement: for any
 * text, which questions to the switch stand in front of it, and which answer lets it show. The guards on
 * promises and on pinned statements both use it.
 */

/** One question to the switch, and the answer under which the text shows. */
export interface Condition {
  /** "rewards", "giftCards", or one of the two questions below. */
  asks: string;
  yes: boolean;
}

/** `accountShowsRewards()`: may an account show points? */
export const ACCOUNT = "points in account";
/** `directOrdersEarnPoints()`: does an order placed on this site earn points? */
export const DIRECT = "direct orders earn points";

/** The program a `programState(...)` call asks about: its literal argument, or the expression as written. */
const programOf = (argument: string) => argument.trim().replace(/^["'`](.*)["'`]$/, "$1");

/** Names a file gives to what the switch says: `const on = programState("rewards").active` and the like. */
function switchNames(text: string): { flags: Map<string, string>; programs: Map<string, string> } {
  const flags = new Map<string, string>();
  const programs = new Map<string, string>();
  for (const match of text.matchAll(/const (\w+) = programState\(([^)]*)\)(\.active)?;/g)) {
    (match[3] ? flags : programs).set(match[1] ?? "", programOf(match[2] ?? ""));
  }
  for (const match of text.matchAll(/const (\w+) = accountShowsRewards\(\);/g)) {
    flags.set(match[1] ?? "", ACCOUNT);
  }
  for (const match of text.matchAll(/const (\w+) = directOrdersEarnPoints\(\);/g)) {
    flags.set(match[1] ?? "", DIRECT);
  }
  return { flags, programs };
}

export interface Conditions {
  source: ts.SourceFile;
  /** The questions to the switch that stand in front of a node, outermost first. None: it always shows. */
  on: (node: ts.Node) => Condition[];
}

export function conditionsOf(file: SourceFile): Conditions {
  const source = ts.createSourceFile(
    file.name,
    file.text,
    ts.ScriptTarget.ES2022,
    true,
    file.name.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const { flags, programs } = switchNames(file.text);

  /** What this condition asks the switch, when it asks the switch and nothing weaker. */
  const question = (condition: ts.Expression): string | null => {
    const text = condition
      .getText(source)
      .replace(/^\((.*)\)$/s, "$1")
      .trim();
    if (text === "accountShowsRewards()") return ACCOUNT;
    if (text === "directOrdersEarnPoints()") return DIRECT;
    const direct = /^programState\(([^)]*)\)\.active$/.exec(text);
    if (direct) return programOf(direct[1] ?? "");
    const program = /^(\w+)\.active$/.exec(text);
    if (program) return programs.get(program[1] ?? "") ?? null;
    return flags.get(text) ?? null;
  };

  /** The condition a branch stands behind: `taken` says whether the branch is the one taken on "true". */
  const read = (condition: ts.Expression, taken: boolean): Condition | null => {
    const asked = question(condition);
    if (asked !== null) return { asks: asked, yes: taken };
    const isNot =
      ts.isPrefixUnaryExpression(condition) &&
      condition.operator === ts.SyntaxKind.ExclamationToken;
    const denied = isNot ? question(condition.operand) : null;
    return denied === null ? null : { asks: denied, yes: !taken };
  };

  const on = (node: ts.Node): Condition[] => {
    const found: Condition[] = [];
    for (let child = node; child.parent !== undefined; child = child.parent) {
      const parent = child.parent;
      let condition: Condition | null = null;
      if (ts.isConditionalExpression(parent)) {
        if (child === parent.whenTrue) condition = read(parent.condition, true);
        if (child === parent.whenFalse) condition = read(parent.condition, false);
      } else if (ts.isBinaryExpression(parent) && child === parent.right) {
        const operator = parent.operatorToken.kind;
        if (operator === ts.SyntaxKind.AmpersandAmpersandToken) condition = read(parent.left, true);
        if (operator === ts.SyntaxKind.BarBarToken) condition = read(parent.left, false);
      } else if (ts.isIfStatement(parent)) {
        if (child === parent.thenStatement) condition = read(parent.expression, true);
        if (child === parent.elseStatement) condition = read(parent.expression, false);
      }
      if (condition) found.unshift(condition);
    }
    return found;
  };

  return { source, on };
}

/** How the pins name the state under which a text shows. */
export function stateName(conditions: Condition[]): string {
  if (conditions.length === 0) return "always";
  return conditions
    .map(({ asks, yes }) => {
      if (asks === ACCOUNT) return yes ? "points in account" : "no points in account";
      if (asks === DIRECT)
        return yes ? "direct orders earn points" : "direct orders earn no points";
      return `${asks === "giftCards" ? "gift cards" : asks} ${yes ? "on" : "off"}`;
    })
    .join(" + ");
}

/** The state under which a name used by the code is filed: it is not a text anyone reads. */
export const CODE = "code";

/** What the switch must answer for a state to show: "yes", "no", or nothing to ask ("always", "code"). */
export function answerOf(state: string): "yes" | "no" | "always" | "code" {
  if (state === "always" || state === CODE) return state;
  const innermost = state.split(" + ").at(-1) ?? state;
  return / off$|^no | no /.test(innermost) ? "no" : "yes";
}

const CODE_CALLS = ["programState", "createFileRoute", "canonicalUrl"];
const CODE_PROPERTIES = ["id", "category", "topic", "tags", "keywords", "href", "to"];
const CODE_ATTRIBUTES = ["to", "href", "id"];

/** A class list or an inline style: how a text looks, never a text. */
function isStyle(node: ts.Node, source: ts.SourceFile): boolean {
  for (let parent = node.parent; parent !== undefined; parent = parent.parent) {
    if (ts.isCallExpression(parent) && parent.expression.getText(source) === "cn") return true;
    if (ts.isJsxAttribute(parent)) {
      const name = parent.name.getText(source);
      return name === "className" || name === "style";
    }
  }
  return false;
}

/** A key, a path or a search tag: a program id, a route, an anchor, the tags an answer is found by. */
function isCode(node: ts.Node & { text: string }, source: ts.SourceFile): boolean {
  if (/^\/[\w\-/.[\]$]*$/.test(node.text.trim())) return true;
  for (let parent = node.parent; parent !== undefined; parent = parent.parent) {
    if (ts.isTypeNode(parent)) return true;
    if (ts.isCallExpression(parent)) return CODE_CALLS.includes(parent.expression.getText(source));
    if (ts.isPropertyAssignment(parent)) {
      return CODE_PROPERTIES.includes(parent.name.getText(source));
    }
    if (ts.isJsxAttribute(parent)) return CODE_ATTRIBUTES.includes(parent.name.getText(source));
    if (ts.isJsxElement(parent) || ts.isJsxFragment(parent)) return false;
  }
  return false;
}

/**
 * What the switch decides in a file, and what names the programs: every text that stands behind a condition on
 * the switch, whatever it says, and every text that names a program, wherever it stands. Each is filed under
 * the state in which the code shows it: "rewards on", "gift cards off", "points in account", ... A text that
 * names a program with no condition in front of it is filed under "always", or under "code" when it is a name
 * only the code reads. In order, within each state.
 */
export function statementsIn(file: SourceFile): Record<string, string[]> {
  const { source, on } = conditionsOf(file);
  const filed: Record<string, string[]> = {};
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
      const conditions = on(node);
      const decided = conditions.length > 0 && text !== "" && !isStyle(node, source);
      if (decided) (filed[stateName(conditions)] ??= []).push(text);
      else if (PROGRAM_WORDS.test(text))
        (filed[isCode(node, source) ? CODE : "always"] ??= []).push(text);
    }
    ts.forEachChild(node, visit);
  };
  visit(source);
  return filed;
}
