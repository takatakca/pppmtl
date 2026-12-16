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

const FILLER_WORDS = new Set([
  "i",
  "im",
  "a",
  "an",
  "the",
  "want",
  "would",
  "like",
  "looking",
  "for",
  "show",
  "me",
  "some",
  "please",
  "get",
  "give",
  "of",
  "my",
  "with",
  "and",
  "to",
  "do",
  "you",
  "have",
  "any",
  "je",
  "veux",
  "moi",
  "montre",
  "montrez",
  "des",
  "du",
  "de",
  "la",
  "le",
  "les",
  "cherche",
  "voudrais",
  "avez",
  "vous",
  "svp",
  "sil",
  "plait",
  "yo",
  "quiero",
  "quisiera",
  "dame",
  "por",
  "favor",
  "el",
  "los",
  "las",
  "unos",
  "con",
  "para",
  "tienen",
  "tiene",
  "busco",
  "que",
  "sans",
  "sin",
  "no",
  "not",
  "without",
  "pas",
  "d",
  "del",
  "al",
  "porfa",
]);

const NEGATION_PREFIX = /(?:^|\s)(?:no|not|without|sans|sin|pas de|pas d)\s*$/;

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

/**
 * Clover size choices at PPP are named in French only. These English spoken sizes map to the
 * exact French choice label; they never invent a choice that the item does not offer.
 */
const ENGLISH_OPTION_ALIASES: Record<string, string[]> = {
  petite: ["small"],
  moyenne: ["medium"],
  grande: ["large"],
  "extra large": ["extra large"],
};

export function voiceOptionLabel(choice: ModifierChoice, lang: Lang): string {
  if (lang === "fr") return choice.labelFr;
  if (lang === "es") {
    const spanishAlias = SPANISH_OPTION_ALIASES[normalize(choice.labelEn)]?.[0];
    return choice.labelEs ?? spanishAlias ?? choice.labelEn;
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
  for (let i = words.length - 1; i >= 0; i--) {
    const value = /^\d+$/.test(words[i]!) ? Number(words[i]) : QUANTITY_WORDS[words[i]!];
    if (Number.isSafeInteger(value) && value! >= 1 && value! <= 20) return value!;
  }
  return 1;
}

function findBoundedOccurrences(text: string, phrase: string) {
  const found: Array<{ start: number; end: number }> = [];
  let from = 0;
  while (from <= text.length - phrase.length) {
    const start = text.indexOf(phrase, from);
    if (start < 0) break;
    const end = start + phrase.length;
    const leftOk = start === 0 || text[start - 1] === " ";
    const rightOk = end === text.length || text[end] === " ";
    if (leftOk && rightOk) found.push({ start, end });
    from = start + 1;
  }
  return found;
}

function optionEntries(item: MenuItem) {
  return (item.modifierGroups ?? []).flatMap((group) =>
    group.choices.map((choice) => ({
      groupId: group.id,
      choice,
      labels: [
        ...new Set(
          [
            choice.labelEn,
            choice.labelFr,
            choice.labelEs ?? "",
            ...(SPANISH_OPTION_ALIASES[normalize(choice.labelEn)] ?? []),
            ...(ENGLISH_OPTION_ALIASES[normalize(choice.labelFr)] ?? []),
          ]
            .map(normalize)
            .filter((label) => label.length >= 3),
        ),
      ],
    })),
  );
}

function optionMentions(item: MenuItem, segment: string): VoiceOptionMention[] {
  const normalized = normalize(segment);
  const found: VoiceOptionMention[] = [];

  for (const entry of optionEntries(item)) {
    const occurrences = entry.labels.flatMap((label) => findBoundedOccurrences(normalized, label));
    if (!occurrences.length) continue;

    // Conflicting mentions (e.g. "with bacon, without bacon") are not safe suggestions.
    // Suppress the option entirely rather than guessing which occurrence the speaker intended.
    const hasNegatedOccurrence = occurrences.some(({ start }) =>
      NEGATION_PREFIX.test(normalized.slice(0, start)),
    );
    if (hasNegatedOccurrence) continue;

    found.push({
      groupId: entry.groupId,
      choiceId: entry.choice.id,
      label: entry.choice.labelEn,
      labelFr: entry.choice.labelFr,
      labelEs: voiceOptionLabel(entry.choice, "es"),
    });
  }
  return found;
}

function hasUnknownWords(item: MenuItem, segment: string) {
  const normalized = normalize(segment);
  const tokens = normalized.split(" ").filter(Boolean);
  const accepted = new Set([...FILLER_WORDS, ...Object.keys(QUANTITY_WORDS)]);
  const acceptedSpans = optionEntries(item).flatMap((entry) =>
    entry.labels.flatMap((label) => findBoundedOccurrences(normalized, label)),
  );
  const covered = new Set<number>();

  for (const span of acceptedSpans) {
    for (let i = span.start; i < span.end; i++) covered.add(i);
    const prefix = normalized.slice(0, span.start);
    const negation = prefix.match(NEGATION_PREFIX)?.[0];
    if (negation) {
      for (let i = span.start - negation.length; i < span.start; i++) covered.add(i);
    }
  }

  let cursor = 0;
  for (const token of tokens) {
    const start = normalized.indexOf(token, cursor);
    const end = start + token.length;
    cursor = end;
    if (
      accepted.has(token) ||
      (token.length > 0 &&
        [...token].every((character) => character >= "0" && character <= "9") &&
        Number(token) >= 1 &&
        Number(token) <= 20)
    ) {
      continue;
    }

    let isCovered = true;
    for (let i = start; i < end; i++) {
      if (!covered.has(i)) {
        isCovered = false;
        break;
      }
    }
    if (!isCovered) return true;
  }
  return false;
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
 * Conservative multilingual parser: whole-word catalog matches only. Every product occurrence is
 * retained; unknown words in any phrase force clarification. Negated options are never suggested.
 * Option mentions remain suggestions only and never mutate cart selections.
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
      for (const occurrence of findBoundedOccurrences(normalized, name)) {
        matches.push({ ...occurrence, item, name });
      }
    }
  }
  if (!matches.length) return { status: "unmatched" };
  matches.sort(
    (a, b) =>
      a.start - b.start || b.name.length - a.name.length || a.item.id.localeCompare(b.item.id),
  );

  const chosen: typeof matches = [];
  for (const match of matches) {
    const previous = chosen.at(-1);
    if (previous && match.start < previous.end) {
      // Only equally specific names (same span) are ambiguous. A shorter alias such as
      // "poutine" must not override the exact product name "poutine classique".
      if (
        match.item.id !== previous.item.id &&
        match.start === previous.start &&
        match.end === previous.end
      ) {
        return { status: "ambiguous", candidates: [previous.item, match.item].slice(0, 5) };
      }
      if (
        match.item.id === previous.item.id &&
        match.start === previous.start &&
        match.end > previous.end
      ) {
        chosen[chosen.length - 1] = match;
      }
      continue;
    }
    chosen.push(match);
  }
  if (!chosen.length) return { status: "unmatched" };

  const prefix = normalized.slice(0, chosen[0]!.start);
  if (hasUnknownWords(chosen[0]!.item, prefix)) return { status: "unmatched" };

  const lines: VoiceOrderLine[] = [];
  for (let index = 0; index < chosen.length; index++) {
    const match = chosen[index]!;
    const next = chosen[index + 1];
    const segment = normalized.slice(match.end, next?.start ?? normalized.length);
    if (hasUnknownWords(match.item, segment)) return { status: "unmatched" };

    lines.push({
      item: match.item,
      quantity: quantityFrom(
        index === 0 ? prefix : normalized.slice(chosen[index - 1]!.end, match.start),
      ),
      // Options spoken before the first product ("deux grandes poutine classique") belong to it.
      optionMentions: optionMentions(match.item, index === 0 ? `${prefix} ${segment}` : segment),
    });
  }
  return { status: "order", lines };
}

export function matchVoiceOptions(item: MenuItem, transcript: string): VoiceOptionMention[] {
  return optionMentions(item, transcript);
}
