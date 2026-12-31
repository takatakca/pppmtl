import { readFileSync, readdirSync } from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * Every file under src/ that names PPP Rewards or PPP gift cards, sorted by what it does with the switch in
 * src/config/programs.ts. Tests and generated files are left out. The guard test next to this file and the
 * package test both use it, so the package document counts the same files as the guard.
 */
const SRC = fileURLToPath(new URL("../../../", import.meta.url));
const ROOT = fileURLToPath(new URL("../../../../", import.meta.url));

export interface SourceFile {
  /** Path under src/. */
  name: string;
  text: string;
}

function read(dir: string): SourceFile[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}${entry.name}`;
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : read(`${path}/`);
    const isSource = /\.tsx?$/.test(entry.name) && !/\.test\.tsx?$/.test(entry.name);
    if (!isSource || entry.name === "routeTree.gen.ts") return [];
    return [{ name: path.slice(SRC.length), text: readFileSync(path, "utf8") }];
  });
}

/** Words that name the two programs, in the three languages of the site. */
export const PROGRAM_WORDS =
  /rewards?|r[ée]compenses?|recompensas?|loyalty|fid[ée]lit[ée]|fidelidad|gift[ -]?cards?|cartes?[ -]cadeaux?|tarjetas? de regalo|(?<!entry )\bpoints\b|\bpuntos\b|LOY4LTY|REW4RD/i;

export const SWITCH_FILE = "config/programs.ts";

/** A file reads the switch when it imports it, directly or through the server-side check. */
export const readsSwitch = (file: SourceFile): boolean =>
  /from "@\/config\/programs"|from "@\/lib\/programs\//.test(file.text);

/** The server-side check, its types and the internal screen. No customer reads these. */
export const INTERNAL_READERS = [
  "lib/integration/integrations.functions.ts",
  "lib/programs/merchant-lock.server.ts",
  "lib/programs/types.ts",
  "routes/admin.integrations.tsx",
];

export type ReviewedClass = "label" | "routing" | "not-active" | "comment" | "outside";

/**
 * Files that name the programs without reading the switch. A person read each one and sorted it:
 *  - label: names a program page or links to it, nothing more;
 *  - routing: says where to ask a question, or lists the topics a page answers;
 *  - not-active: says the service is not available;
 *  - comment: a code comment only, or the word in another sense;
 *  - outside: presents a program to customers or to search engines and does not follow the switch.
 * A new file that names the programs must be read and added here, or read the switch.
 */
export const REVIEWED: Record<string, ReviewedClass> = {
  "components/acquisition/acquisition-popup.tsx": "comment",
  "components/franchise/brand-footer.tsx": "label",
  "components/home/gift-card-block.tsx": "outside",
  "components/layout/ppp-footer.tsx": "label",
  "components/layout/ppp-header.tsx": "label",
  "components/support/support-router.tsx": "routing",
  "config/brands.ts": "comment",
  "i18n/en.ts": "label",
  "i18n/es.ts": "label",
  "i18n/fr.ts": "label",
  "lib/brand/directory.ts": "comment",
  "lib/brand/facts.ts": "label",
  "lib/customer/repositories.ts": "comment",
  "routes/__root.tsx": "outside",
  "routes/account.tsx": "outside",
  "routes/faq.tsx": "routing",
  "routes/franchise.tsx": "not-active",
  "routes/index.tsx": "label",
  "routes/robots[.]txt.ts": "comment",
  "routes/sitemap[.]xml.ts": "label",
};

const TEXT_FILE = /\.(tsx?|m?js|json|html|txt|xml|webmanifest|md)$/;

function readText(dir: string): SourceFile[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = `${dir}${entry.name}`;
    if (entry.isDirectory()) {
      const skipped = entry.name === "node_modules" || /^\.(?!well-known$)/.test(entry.name);
      return skipped ? [] : readText(`${path}/`);
    }
    if (!TEXT_FILE.test(entry.name) || entry.name === "package-lock.json") return [];
    return [{ name: path.slice(ROOT.length), text: readFileSync(path, "utf8") }];
  });
}

/** Files of the mobile app and of public/ that name the programs. None today. */
export function namedOutsideSrc(): string[] {
  return [...readText(`${ROOT}mobile/`), ...readText(`${ROOT}public/`)]
    .filter((file) => PROGRAM_WORDS.test(file.text))
    .map((file) => file.name)
    .sort();
}

export interface Inventory {
  /** Number of source files read. */
  files: number;
  /** Files shown to customers that read the switch. */
  customerReaders: string[];
  /** Internal files that read the switch. */
  internalReaders: string[];
  /** Reviewed files, by class. */
  reviewed: Record<ReviewedClass, string[]>;
  /** Files that name the programs, do not read the switch and were not reviewed. Must stay empty. */
  unsorted: string[];
  /** Reviewed entries that no longer apply: the file is gone, reads the switch or names no program. */
  stale: string[];
  /** The text of one file. */
  textOf: (name: string) => string;
}

export function inventory(): Inventory {
  const files = read(SRC);
  const byName = new Map(files.map((file) => [file.name, file]));
  const readers = files
    .filter((file) => file.name !== SWITCH_FILE && readsSwitch(file))
    .map((file) => file.name)
    .sort();
  const naming = files.filter((file) => file.name !== SWITCH_FILE && PROGRAM_WORDS.test(file.text));
  const reviewed: Record<ReviewedClass, string[]> = {
    label: [],
    routing: [],
    "not-active": [],
    comment: [],
    outside: [],
  };
  for (const [name, kind] of Object.entries(REVIEWED)) reviewed[kind].push(name);
  return {
    files: files.length,
    customerReaders: readers.filter((name) => !INTERNAL_READERS.includes(name)),
    internalReaders: readers.filter((name) => INTERNAL_READERS.includes(name)),
    reviewed,
    unsorted: naming
      .filter((file) => !readsSwitch(file) && !(file.name in REVIEWED))
      .map((file) => file.name)
      .sort(),
    stale: Object.keys(REVIEWED).filter((name) => {
      const file = byName.get(name);
      return !file || readsSwitch(file) || !PROGRAM_WORDS.test(file.text);
    }),
    textOf: (name) => byName.get(name)?.text ?? "",
  };
}
