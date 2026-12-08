import type { Lang, MenuItem } from "@/data/menu";
import type { ModifierChoice } from "@/data/catalog-types";
import { normalize } from "@/lib/search";

export interface VoiceOptionMention {
  groupId: string;
  choiceId: string;
  label: string;
  labelFr: string;
  labelEs: string;
}

export type VoiceOrderIntent =
  | {
      status: "resolved";
      item: MenuItem;
      quantity: number;
      optionMentions: VoiceOptionMention[];
    }
  | { status: "ambiguous"; candidates: MenuItem[]; quantity: number }
  | { status: "unmatched"; quantity: number };

export interface VoiceOrderLine {
  item: MenuItem;
  quantity: number;
  optionMentions: VoiceOptionMention[];
}

export type VoiceOrderCommand =
  | { status: "order"; lines: VoiceOrderLine[] }
  | { status: "ambiguous"; candidates: MenuItem[] }
  | { status: "unmatched" }
  | { status: "cancel" }
  | { status: "confirm" };

const QUANTITY_WORDS: Record<string, number> = {
  one: 1,
  a: 1,
  un: 1,
  une: 1,
  uno: 1,
  una: 1,
  two: 2,
  deux: 2,
  dos: 2,
  three: 3,
  trois: 3,
  tres: 3,
  four: 4,
  quatre: 4,
  cuatro: 4,
  five: 5,
  cinq: 5,
  cinco: 5,
};

const CANCEL_WORDS = new Set([
  "cancel",
  "cancel order",
  "annule",
  "annuler",
  "anular",
  "cancelar",
  "stop",
]);

const CONFIRM_WORDS = new Set([
  "confirm",
  "confirm order",
  "add to order",
  "ajoute",
  "confirmer",
  "confirmar",
  "agregar",
]);


const SPANISH_OPTION_ALIASES: Record<string, string[]> = {
  bacon: ["tocino"],
  "extra cheese": ["queso extra", "queso adicional"],
  cheese: ["queso"],
  "extra sauce": ["salsa extra"],
  "hot sauce": ["salsa picante"],
  onion: ["cebolla"],
  onions: ["cebolla"],
  mushrooms: ["champiñones", "hongos"],
  "green peppers": ["pimientos verdes"],
  olives: ["aceitunas"],
  tomatoes: ["tomates"],
  lettuce: ["lechuga"],
  pickles: ["pepinillos"],
  fries: ["papas fritas"],
  "french fries": ["papas fritas"],
  gravy: ["salsa"],
};

export function voiceOptionLabel(choice: ModifierChoice, lang: Lang): string {
  if (lang === "fr") return choice.labelFr;
  if (lang === "es") {
    return (
      choice.labelEs ??
      choice.aliasesEs?.[0] ??
      SPANISH_OPTION_ALIASES[normalize(choice.labelEn)]?.[0] ??
      choice.labelEn
    );
  }
  return choice.labelEn;
}

function matchingNames(item: MenuItem) {
  return [
    ...new Set(
      [
        item.nameEn,
        item.nameFr,
        item.nameEs ?? "",
        ...item.aliasesEn,
        ...item.aliasesFr,
        ...(item.aliasesEs ?? []),
      ]
        .map(normalize)
        .filter((name) => name.length >= 4),
    ),
  ].sort((a, b) => b.length - a.length);
}

function quantityFrom(text: string) {
  const words = normalize(text).split(" ").filter(Boolean);
  const first = words.at(-1) ?? "";
  const value = /^\d+$/.test(first) ? Number(first) : QUANTITY_WORDS[first];
  return Number.isSafeInteger(value) && value! >= 1 && value! <= 20 ? value! : 1;
}

function optionMentions(item: MenuItem, segment: string): VoiceOptionMention[] {
  const normalized = normalize(segment);
  const found: VoiceOptionMention[] = [];

  for (const group of item.modifierGroups ?? []) {
    for (const choice of group.choices) {
      const labels = [
        choice.labelEn,
        choice.labelFr,
        choice.labelEs ?? "",
        ...(choice.aliasesEs ?? []),
        ...(SPANISH_OPTION_ALIASES[normalize(choice.labelEn)] ?? []),
      ]
        .map(normalize)
        .filter((label) => label.length >= 3);

      if (labels.some((label) => normalized.includes(label))) {
        found.push({
          groupId: group.id,
          choiceId: choice.id,
          label: choice.labelEn,
          labelFr: choice.labelFr,
          labelEs: voiceOptionLabel(choice, "es"),
        });
      }
    }
  }

  return found;
}

/** Single-item compatibility resolver. A compound order remains ambiguous here. */
export function interpretVoiceOrder(transcript: string, items: MenuItem[]): VoiceOrderIntent {
  const command = interpretVoiceOrderCommand(transcript, items);

  if (command.status === "order" && command.lines.length === 1) {
    const line = command.lines[0]!;
    return {
      status: "resolved",
      item: line.item,
      quantity: line.quantity,
      optionMentions: line.optionMentions,
    };
  }

  if (command.status === "ambiguous") {
    return { status: "ambiguous", candidates: command.candidates, quantity: 1 };
  }

  if (command.status === "order" && command.lines.length > 1) {
    return {
      status: "ambiguous",
      candidates: command.lines.map((line) => line.item),
      quantity: 1,
    };
  }

  return { status: "unmatched", quantity: 1 };
}

/**
 * Conservative multilingual command parser. Every product phrase must map to exactly one catalog item.
 * Options are matched only in the phrase segment belonging to that item; they are suggestions for review,
 * never silently written to the cart. Unknown/ambiguous product speech is never guessed.
 */
export function interpretVoiceOrderCommand(
  transcript: string,
  items: MenuItem[],
): VoiceOrderCommand {
  const normalized = normalize(transcript).trim();

  if (!normalized) return { status: "unmatched" };
  if (CANCEL_WORDS.has(normalized)) return { status: "cancel" };
  if (CONFIRM_WORDS.has(normalized)) return { status: "confirm" };

  const matches: Array<{ start: number; end: number; item: MenuItem; name: string }> = [];

  for (const item of items) {
    for (const name of matchingNames(item)) {
      const start = normalized.indexOf(name);
      if (start >= 0) matches.push({ start, end: start + name.length, item, name });
    }
  }

  if (!matches.length) return { status: "unmatched" };
  matches.sort((a, b) => a.start - b.start || b.name.length - a.name.length);

  const chosen: typeof matches = [];

  for (const match of matches) {
    const previous = chosen.at(-1);

    if (previous && match.start < previous.end) {
      if (match.item.id !== previous.item.id && match.start === previous.start) {
        return {
          status: "ambiguous",
          candidates: [previous.item, match.item].slice(0, 5),
        };
      }
      continue;
    }

    chosen.push(match);
  }

  const lines: VoiceOrderLine[] = chosen.map((match, index) => {
    const previousEnd = index === 0 ? 0 : chosen[index - 1]!.end;
    const nextStart = chosen[index + 1]?.start ?? normalized.length;
    const before = normalized.slice(previousEnd, match.start);
    const after = normalized.slice(match.end, nextStart);

    return {
      item: match.item,
      quantity: quantityFrom(before),
      optionMentions: optionMentions(match.item, after),
    };
  });

  return { status: "order", lines };
}

/** Match spoken modifier labels to the item's real Clover choices; callers still validate group limits. */
export function matchVoiceOptions(item: MenuItem, transcript: string): VoiceOptionMention[] {
  return optionMentions(item, transcript);
}
