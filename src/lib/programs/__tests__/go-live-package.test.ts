import { readFileSync } from "node:fs";
import ts from "typescript";
import { describe, expect, it } from "vitest";
import {
  ACCOUNT_REWARDS_CONNECTED,
  DIRECT_ORDERS_EARN_POINTS,
  programDefinitions,
} from "@/config/programs";
import { classifyMerchant } from "../merchant-lock.server";
import { findPromises } from "./promise-gating";
import { inventory } from "./statement-inventory";
import { answerOf, statementsIn } from "./switch-conditions";

/**
 * The go-live package (docs/integrations/rewards-gift-cards.md) is a checklist with a score. These tests
 * recount it from its own rows and from the code, so the score cannot drift from the checklist, every open
 * row keeps a step, and the file cannot call a program on while the switch says it is off.
 */
const fromRoot = (path: string) => new URL(`../../../../${path}`, import.meta.url);
const doc = readFileSync(fromRoot("docs/integrations/rewards-gift-cards.md"), "utf8");

type Status = "READY" | "PARTIAL" | "MISSING";

interface ChecklistRow {
  id: string;
  item: string;
  status: Status;
  /** The fraction as written, for a partial row: "18/48". */
  fraction: string;
  /** What the row counts for: 1/1 when ready, 0/1 when missing, the stated fraction when partial. */
  done: number;
  outOf: number;
  detail: string;
  owner: string;
  where: string;
}

const cellsOf = (line: string): string[] =>
  line
    .split("|")
    .slice(1, -1)
    .map((cell) => cell.trim());

function readStatus(text: string): Pick<ChecklistRow, "status" | "fraction" | "done" | "outOf"> {
  if (text === "READY") return { status: "READY", fraction: "", done: 1, outOf: 1 };
  if (text === "MISSING") return { status: "MISSING", fraction: "", done: 0, outOf: 1 };
  const partial = /^PARTIAL ((\d+)\/(\d+))$/.exec(text);
  if (!partial) throw new Error(`Unknown status "${text}"`);
  return {
    status: "PARTIAL",
    fraction: partial[1] ?? "",
    done: Number(partial[2]),
    outOf: Number(partial[3]),
  };
}

const rows: ChecklistRow[] = doc
  .split("\n")
  .filter((line) => /^\| P\d+ \|/.test(line))
  .map((line) => {
    const cells = cellsOf(line);
    const [id = "", item = "", status = "", detail = "", owner = "", where = ""] = cells;
    if (cells.length !== 6) throw new Error(`Row ${id} needs 6 cells, found ${cells.length}`);
    return { id, item, detail, owner, where, ...readStatus(status) };
  });

/** The text of one numbered section, up to the next heading of the same level. */
function section(title: RegExp): string {
  const lines = doc.split("\n");
  const start = lines.findIndex((line) => title.test(line));
  if (start < 0) throw new Error(`Section ${String(title)} not found`);
  const rest = lines.slice(start + 1);
  const end = rest.findIndex((line) => line.startsWith("## "));
  return (end < 0 ? rest : rest.slice(0, end)).join("\n");
}

/** One captured value from a line of the file. */
function stated(text: string, line: RegExp): string {
  const found = line.exec(text);
  if (!found) throw new Error(`${String(line)} not found`);
  return found[1] ?? "";
}

/**
 * A share as a percentage with one decimal, from whole numbers only, so an exact half always rounds up and
 * the figure does not depend on how a fraction happens to be stored.
 */
function percent(done: number, outOf: number): string {
  const tenths = Math.floor((2000 * done + outOf) / (2 * outOf));
  return `${Math.floor(tenths / 10)}.${tenths % 10}`;
}

/** The rows added up as one fraction: what is done, out of what. */
function total(list: ChecklistRow[]): { done: number; outOf: number } {
  return list.reduce(
    (sum, row) => ({
      done: sum.done * row.outOf + row.done * sum.outOf,
      outOf: sum.outOf * row.outOf,
    }),
    { done: 0, outOf: 1 },
  );
}

const ids = (list: ChecklistRow[]) => list.map((row) => row.id).join(", ");

const ready = rows.filter((row) => row.status === "READY");
const partial = rows.filter((row) => row.status === "PARTIAL");
const missing = rows.filter((row) => row.status === "MISSING");
const done = total(rows);
const score = percent(done.done, done.outOf * rows.length);
const found = inventory();

describe("go-live package: the checklist", () => {
  it("numbers the rows from 1 with no gap and no repeat", () => {
    const numbers = rows.map((row) => Number(row.id.slice(1))).sort((a, b) => a - b);
    expect(numbers.length).toBeGreaterThan(0);
    expect(numbers).toEqual(numbers.map((_, index) => index + 1));
  });

  it("gives every row its evidence or gap, an owner and a place", () => {
    for (const row of rows) {
      expect(row.item, row.id).not.toBe("");
      expect(row.detail, row.id).not.toBe("");
      expect(row.where, row.id).not.toBe("");
      if (row.status !== "READY") expect(row.owner, row.id).toMatch(/[A-Za-z]/);
      if (row.status === "PARTIAL") {
        expect(row.done, row.id).toBeGreaterThan(0);
        expect(row.done, row.id).toBeLessThan(row.outOf);
      }
    }
  });
});

describe("go-live package: the count", () => {
  const count = section(/^## \d+\. The count$/);

  it("adds up to the stated totals", () => {
    expect(stated(count, /^Items required: (\d+)$/m)).toBe(String(rows.length));
    expect(stated(count, /^Ready: (\d+) \(/m)).toBe(String(ready.length));
    expect(stated(count, /^Ready: \d+ \(([^)]*)\)$/m)).toBe(ids(ready));
    expect(stated(count, /^Partial: (\d+) \(/m)).toBe(String(partial.length));
    for (const row of partial) expect(count).toContain(`${row.id} counts ${row.fraction}`);
    expect(stated(count, /^Missing: (\d+)$/m)).toBe(String(missing.length));
  });

  it("states the percentage the rows give, and no more", () => {
    expect(stated(count, /^Score: .* = ([\d.]+) %$/m)).toBe(score);
    expect(stated(count, /^Strict score[^\n]* = ([\d.]+) %$/m)).toBe(
      percent(ready.length, rows.length),
    );
    expect(stated(doc, /^\*\*Verdict: [^\n]*: ([\d.]+) %\.\*\*$/m)).toBe(score);
    expect(doc).toContain(`${ready.length} of ${rows.length} code items are built and proven`);
  });

  it("rounds an exact half up, the same way every time", () => {
    expect(percent(41875, 100000)).toBe("41.9");
    expect(percent(3, 10)).toBe("30.0");
    expect(percent(0, 10)).toBe("0.0");
  });

  it("counts as on main only the ready rows that live there", () => {
    const onMain = ready.filter((row) => row.where.startsWith("`main`"));
    expect(stated(count, /^Already on main: (\d+) \(/m)).toBe(String(onMain.length));
    expect(stated(count, /^Already on main: \d+ \(([^)]*)\)/m)).toBe(ids(onMain));
    expect(stated(count, /^Already on main:[^\n]* = ([\d.]+) %$/m)).toBe(
      percent(onMain.length, rows.length),
    );
  });
});

describe("go-live package: every file that names the programs", () => {
  const table = section(/^## \d+\. Every file that names the programs$/);
  /** The same text as one line, so a sentence is found wherever the file breaks its lines. */
  const prose = table.replace(/\s+/g, " ");
  const files = (kind: string) => stated(table, new RegExp(`^\\| ${kind} \\| (\\d+) \\|$`, "m"));

  it("counts the files the guard counts", () => {
    expect(files("Reads the switch, shown to customers")).toBe(
      String(found.customerReaders.length),
    );
    expect(files("Reads the switch, internal")).toBe(String(found.internalReaders.length));
    expect(files("Names a program page or links to it, nothing more")).toBe(
      String(found.reviewed.label.length),
    );
    expect(files("Says where to ask, or lists the topics of a page")).toBe(
      String(found.reviewed.routing.length),
    );
    expect(files("Says the service is not available")).toBe(
      String(found.reviewed["not-active"].length),
    );
    expect(files("Code comment only, or the word in another sense")).toBe(
      String(found.reviewed.comment.length),
    );
    expect(files("Makes a statement that does not follow the switch")).toBe(
      String(found.reviewed.outside.length),
    );
  });

  it("gives the number of customer files that read the switch", () => {
    expect(doc).toContain(
      `${found.customerReaders.length} files shown to customers that read the switch`,
    );
  });

  it("gives the number of files whose texts are pinned", () => {
    const reviewed = Object.values(found.reviewed).flat().length;
    const readers = found.customerReaders.length + found.internalReaders.length;
    expect(prose).toContain(`In the ${reviewed} files that do not read the switch`);
    expect(prose).toContain(`In the ${readers} that read it`);
  });

  it("gives the number of texts the switch decides in the customer files, by what it must answer", () => {
    const counted = { yes: 0, no: 0, always: 0, code: 0 };
    for (const name of found.customerReaders) {
      const byState = statementsIn({ name, text: found.textOf(name) });
      for (const [state, texts] of Object.entries(byState))
        counted[answerOf(state)] += texts.length;
    }
    const all = counted.yes + counted.no + counted.always + counted.code;
    expect(prose).toContain(
      `the ${found.customerReaders.length} customer files hold ${all} such texts: ${counted.yes} show only when the switch says yes, ${counted.no} only when it says no, ${counted.always} whatever it says, and ${counted.code} are names only the code reads`,
    );
  });

  it("gives the number of promises and how many sit behind the switch", () => {
    const promised = findPromises();
    const promising = new Set(promised.map((entry) => entry.file)).size;
    const behind = promised.filter((entry) => entry.gated).length;
    const questions = promised.filter((entry) => !entry.gated && entry.question).length;
    expect(behind + questions).toBe(promised.length);
    expect(prose).toContain(
      `${promised.length} such texts in ${promising} files: ${behind} sit behind the switch`,
    );
    expect(prose).toContain(`the other ${questions} are the question`);
  });

  it("names each file whose statement does not follow the switch", () => {
    for (const name of found.reviewed.outside) expect(table).toContain(`\`src/${name}\``);
  });

  it("gives the partial row the share of files that follow the switch", () => {
    const follow = found.customerReaders.length;
    const all = follow + found.reviewed.outside.length;
    const row = rows.find((candidate) => /follows the switch/.test(candidate.item));
    expect(row?.status === "READY" ? `${all}/${all}` : row?.fraction).toBe(`${follow}/${all}`);
  });
});

describe("go-live package: three languages on the program pages", () => {
  /** The restaurant's own name, written as it is in every language. Not a label to translate. */
  const NAMES = ["PPP Pizzeria", "PPP Pizzeria · NDG"];
  const TEXT_ATTRIBUTES = ["aria-label", "placeholder", "title", "alt", "label"];

  /** A text a reader would read: two words or more, or one Capitalised word. Not a path, a key or a class. */
  const readsLikeText = (text: string) =>
    /[A-Za-zÀ-ÿ]{2,}\s+[A-Za-zÀ-ÿ|]/.test(text) || /^[A-ZÀ-Ý][a-zà-ÿ]+$/.test(text);

  /** Is this node inside the translation helper, a class list, a style or a text attribute? */
  function isCountedElsewhere(node: ts.Node): boolean {
    for (let parent = node.parent; parent !== undefined; parent = parent.parent) {
      const called =
        ts.isCallExpression(parent) && ts.isIdentifier(parent.expression)
          ? parent.expression.text
          : "";
      if (called === "t" || called === "cn") return true;
      if (ts.isJsxAttribute(parent)) {
        const name = parent.name.getText();
        if (name === "className" || name === "style" || TEXT_ATTRIBUTES.includes(name)) return true;
      }
    }
    return false;
  }

  /** Is this node inside the page's `head`, the texts given to search engines and link previews? */
  function isInHead(node: ts.Node): boolean {
    for (let parent = node.parent; parent !== undefined; parent = parent.parent) {
      if (ts.isPropertyAssignment(parent) && parent.name.getText() === "head") return true;
    }
    return false;
  }

  interface Shown {
    all: number;
    withSpanish: number;
    /** Written outside the helper and shown on the page: English only. */
    labels: string[];
    /** Written outside the helper, in the page's `head`: English only, for search engines. */
    search: string[];
    /** The sentences without Spanish: their English and their French, as the code has them. */
    waiting: string[][];
  }

  /**
   * What a program file shows: the sentences passed to `t(English, French, Spanish?)`, where Spanish is the
   * optional third text, and every text written outside it, which exists in English only.
   */
  function shown(path: string): Shown {
    const source = ts.createSourceFile(
      path,
      readFileSync(fromRoot(path), "utf8"),
      ts.ScriptTarget.ES2022,
      true,
      ts.ScriptKind.TSX,
    );
    const counted: Shown = { all: 0, withSpanish: 0, labels: [], search: [], waiting: [] };
    /** A text of the helper as written: the string, or the template with its placeholders. */
    const written = (text: ts.Expression) =>
      (ts.isStringLiteralLike(text) ? text.text : text.getText(source)).replace(/\s+/g, " ").trim();
    const keep = (text: string) => {
      const label = text.replace(/\s+/g, " ").trim();
      if (/[A-Za-zÀ-ÿ]{2,}/.test(label) && !NAMES.includes(label)) counted.labels.push(label);
    };
    const visit = (node: ts.Node): void => {
      if (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) return;
      const isT =
        ts.isCallExpression(node) &&
        ts.isIdentifier(node.expression) &&
        node.expression.text === "t";
      if (isT) {
        counted.all += 1;
        if (node.arguments.length >= 3) counted.withSpanish += 1;
        else counted.waiting.push(node.arguments.map(written));
      }
      if (ts.isJsxText(node)) keep(node.text);
      const isTextAttribute =
        ts.isJsxAttribute(node) &&
        TEXT_ATTRIBUTES.includes(node.name.getText()) &&
        node.initializer !== undefined &&
        ts.isStringLiteral(node.initializer);
      if (isTextAttribute) keep(node.initializer.text);
      // A text in plain code: a string the page shows through an expression, or gives to search engines.
      const isString =
        ts.isStringLiteralLike(node) ||
        ts.isTemplateHead(node) ||
        ts.isTemplateMiddle(node) ||
        ts.isTemplateTail(node);
      if (isString && readsLikeText(node.text.trim()) && !isCountedElsewhere(node)) {
        if (isInHead(node)) counted.search.push(node.text.replace(/\s+/g, " ").trim());
        else keep(node.text);
      }
      ts.forEachChild(node, visit);
    };
    visit(source);
    return counted;
  }

  const table = section(/^## \d+\. Partly done$/);
  const prose = table.replace(/\s+/g, " ");
  const files = Array.from(
    table.matchAll(/^\| `(src\/[^`]+)` \| (\d+) \| (\d+) \| (\d+) \|$/gm),
  ).map(([, path = "", all = "", withSpanish = "", labels = ""]) => ({
    path,
    all,
    withSpanish,
    labels,
  }));

  it("counts every file that exists only for the two programs", () => {
    // By name: the two program pages, the two home blocks and the shared details component.
    const programOnly = [...found.customerReaders, ...found.reviewed.outside]
      .filter((name) => /(rewards|gift-card)[^/]*\.tsx$|^components\/programs\//.test(name))
      .map((name) => `src/${name}`)
      .sort();
    expect(files.map((file) => file.path).sort()).toEqual(programOnly);
  });

  it("counts the sentences and the English-only labels the code really has", () => {
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const real = shown(file.path);
      expect(`${file.path}: ${file.withSpanish} of ${file.all}, ${file.labels} labels`).toBe(
        `${file.path}: ${real.withSpanish} of ${real.all}, ${real.labels.length} labels`,
      );
      for (const label of real.labels) expect(table, file.path).toContain(`"${label}"`);
    }
  });

  const sum = (pick: (file: (typeof files)[number]) => string) =>
    files.reduce((running, file) => running + Number(pick(file)), 0);
  const isLanguageRow = (row: ChecklistRow) => /English, French and Spanish/.test(row.item);

  it("gives the partial row the fraction of that count", () => {
    const all = sum((file) => file.all);
    const withSpanish = sum((file) => file.withSpanish);
    const labels = sum((file) => file.labels);
    expect(table).toContain(`| All | ${all} | ${withSpanish} | ${labels} |`);
    const row = rows.find(isLanguageRow);
    const texts = all + labels;
    expect(row?.status === "READY" ? `${texts}/${texts}` : row?.fraction).toBe(
      `${withSpanish}/${texts}`,
    );
  });

  describe("the list of texts that wait for a translation", () => {
    const list = section(/^## \d+\. The texts that wait for a translation$/);
    /** The rows of the table under one `###` heading of that section. */
    const rowsUnder = (heading: string): string[][] => {
      const lines = list.split("\n");
      const start = lines.findIndex((line) => line.startsWith(heading));
      if (start < 0) return [];
      const rest = lines.slice(start + 1);
      const end = rest.findIndex((line) => line.startsWith("### "));
      return (end < 0 ? rest : rest.slice(0, end))
        .filter((line) => line.startsWith("| ") && !/^\| (---|English|Label) /.test(line))
        .map((line) => line.replace(/^\| /, "").replace(/ \|$/, "").split(" | "));
    };

    it("gives every sentence without Spanish word for word, file by file", () => {
      for (const file of files) {
        const real = shown(file.path).waiting;
        const heading = `### \`${file.path}\`: ${real.length} sentences without Spanish`;
        // A file with nothing waiting has no table; any other has its sentences, in the order of the code.
        expect(rowsUnder(heading), file.path).toEqual(real);
      }
    });

    it("gives every label written in English only, with its file", () => {
      const real = files.flatMap((file) =>
        shown(file.path).labels.map((label) => [label, `\`${file.path}\``]),
      );
      expect(rowsUnder(`### Labels written in English only: ${real.length}`)).toEqual(real);
    });

    it("adds up to the numbers of the partial row", () => {
      const waiting = files.reduce((running, file) => running + shown(file.path).waiting.length, 0);
      expect(waiting).toBe(sum((file) => file.all) - sum((file) => file.withSpanish));
      expect(list.replace(/\s+/g, " ")).toContain(
        `the ${waiting} sentences that have no Spanish, as the code has them, and the ${sum((file) => file.labels)} labels written in English only`,
      );
    });
  });

  it("says how many texts for search engines the count leaves out, and what they would change", () => {
    const pages = files
      .map((file) => ({ path: file.path, search: shown(file.path).search }))
      .filter((file) => file.search.length > 0);
    // Only the two pages have a `head`; the three components have none.
    expect(pages.map((file) => file.path).sort()).toEqual([
      "src/routes/gift-cards.tsx",
      "src/routes/rewards.tsx",
    ]);
    const perPage = pages[0]?.search.length ?? 0;
    for (const page of pages) expect(page.search.length, page.path).toBe(perPage);
    const left = perPage * pages.length;
    expect(prose).toContain(`${perPage} texts per page and ${left} in all`);

    // The score if they were counted: the same rows, the language row over the wider number of texts.
    const withSpanish = sum((file) => file.withSpanish);
    const texts = sum((file) => file.all) + sum((file) => file.labels) + left;
    const wider = total(
      rows.map((row) => (isLanguageRow(row) ? { ...row, done: withSpanish, outOf: texts } : row)),
    );
    expect(prose).toContain(
      `P5 would be ${withSpanish} of ${texts} and the score ${percent(wider.done, wider.outOf * rows.length)} %`,
    );
  });
});

describe("go-live package: the ordered steps", () => {
  const steps = section(/^## \d+\. Ordered steps$/)
    .split("\n")
    .filter((line) => /^\| \d+ \|/.test(line))
    .map((line) => {
      const [step = "", who = "", what = "", unblocks = "", verified = ""] = cellsOf(line);
      return { step: Number(step), who, what, unblocks, verified };
    });

  it("numbers the steps in order, each with a doer and a way to verify it", () => {
    expect(steps.length).toBeGreaterThan(0);
    expect(steps.map((entry) => entry.step)).toEqual(steps.map((_, index) => index + 1));
    for (const entry of steps) {
      expect(entry.who, `step ${entry.step}`).not.toBe("");
      expect(entry.what, `step ${entry.step}`).not.toBe("");
      expect(entry.verified, `step ${entry.step}`).not.toBe("");
    }
  });

  it("closes every row that is not ready, and only such rows", () => {
    const open = rows.filter((row) => row.status !== "READY").map((row) => row.id);
    const closed = Array.from(
      new Set(steps.flatMap((entry) => entry.unblocks.match(/\bP\d+\b/g) ?? [])),
    );
    expect(closed.filter((id) => !open.includes(id))).toEqual([]);
    expect(open.filter((id) => !closed.includes(id))).toEqual([]);
  });
});

describe("go-live package: what it may claim", () => {
  const isReady = (item: RegExp) => rows.find((row) => item.test(row.item))?.status === "READY";

  it("calls a program switched on only when the switch is on", () => {
    const giftCardsOn = isReady(/^Gift cards switched on/);
    const rewardsOn = isReady(/^Rewards switched on/);
    expect(giftCardsOn).toBe(programDefinitions.giftCards.enabled);
    expect(rewardsOn).toBe(programDefinitions.rewards.enabled);
    expect(doc).toContain(`Programs on: ${Number(giftCardsOn) + Number(rewardsOn)} of 2`);
  });

  it("quotes sentences the code really has", () => {
    const quoted = [
      ["routes/rewards.tsx", "Rewards are on the way"],
      ["routes/gift-cards.tsx", "Preview only. No payment is collected and no gift card is sent."],
      ["data/support.ts", "where applicable, track rewards"],
      ["components/account/member-dashboard.tsx", "Your rewards progress"],
      ["routes/gift-cards.tsx", "Confirm purchase and redemption with our team."],
      ["routes/gift-cards.tsx", "Ask about validity and remaining balance."],
      ["data/support.ts", "Call your restaurant to check gift card availability and terms."],
    ] as const;
    const flat = doc.replace(/\s+/g, " ");
    for (const [page, sentence] of quoted) {
      expect(flat).toContain(`"${sentence}"`);
      expect(found.textOf(page), page).toContain(sentence);
    }
  });

  it("says a wording is missing only while the switch holds none", () => {
    const isMissing = (item: RegExp) =>
      rows.find((row) => item.test(row.item))?.status === "MISSING";
    const holdsNone = (id: "giftCards" | "rewards") =>
      programDefinitions[id].approval === null && programDefinitions[id].live === null;
    expect(isMissing(/^Gift-card wording/)).toBe(holdsNone("giftCards"));
    expect(isMissing(/^Rewards wording/)).toBe(holdsNone("rewards"));
  });

  it("says the three conditions are all false only while they are", () => {
    const conditions: boolean[] = [
      programDefinitions.rewards.enabled,
      programDefinitions.giftCards.enabled,
      ACCOUNT_REWARDS_CONNECTED,
      DIRECT_ORDERS_EARN_POINTS,
    ];
    expect(doc.includes("Three separate conditions, all false today")).toBe(
      conditions.every((on) => !on),
    );
  });

  it("names no Clover merchant id", () => {
    const idShaped = /\b[A-Za-z0-9]{13}\b/g;
    // The pattern does catch an id: an invented one, in the shape of a Clover merchant id.
    expect("merchant INVENTEDID123 here".match(idShaped)).toEqual(["INVENTEDID123"]);
    const tokens = Array.from(new Set(doc.match(idShaped) ?? []));
    for (const token of tokens) expect(classifyMerchant(token), token).toBe("other");
  });
});
