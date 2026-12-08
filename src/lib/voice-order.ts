import type { MenuItem } from "@/data/menu";
import { normalize } from "@/lib/search";

export interface VoiceOptionMention {
  groupId: string;
  choiceId: string;
  label: string;
  labelFr: string;
}

export type VoiceOrderIntent =
  | { status: "resolved"; item: MenuItem; quantity: number; optionMentions: VoiceOptionMention[] }
  | { status: "ambiguous"; candidates: MenuItem[]; quantity: number }
  | { status: "unmatched"; quantity: number };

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

function quantityFrom(text: string) {
  const words = normalize(text).split(" ");
  const leading = new Set([
    "i", "want", "would", "like", "please", "get", "give",
    "je", "voudrais", "veux", "aimerais", "por", "favor",
    "quiero", "quisiera", "dame",
  ]);
  while (words.length && leading.has(words[0]!)) words.shift();
  const first = words[0] ?? "";
  const value = /^\d+$/.test(first) ? Number(first) : QUANTITY_WORDS[first];
  return Number.isSafeInteger(value) && value! >= 1 && value! <= 20 ? value! : 1;
}

function matchingNames(item: MenuItem) {
  const names = [
    item.nameEn,
    item.nameFr,
    item.nameEs ?? "",
    ...item.aliasesEn,
    ...item.aliasesFr,
    ...(item.aliasesEs ?? []),
  ];
  return [...new Set(names.map(normalize).filter((name) => name.length >= 4))];
}

/**
 * Conservative voice intent resolver. It resolves only a unique longest exact
 * catalog-name/alias phrase. Fuzzy or tied matches are returned for human choice.
 * Modifier mentions are hints only; they are never applied to the cart.
 */
export function interpretVoiceOrder(
  transcript: string,
  items: MenuItem[],
): VoiceOrderIntent {
  const normalized = normalize(transcript);
  const quantity = quantityFrom(transcript);
  if (!normalized) return { status: "unmatched", quantity };

  const matches = items.flatMap((item) =>
    matchingNames(item)
      .filter((name) => normalized.includes(name))
      .map((name) => ({ item, length: name.length })),
  );
  if (!matches.length) return { status: "unmatched", quantity };

  const longest = Math.max(...matches.map((match) => match.length));
  const best = [...new Map(
    matches.filter((match) => match.length === longest).map((match) => [match.item.id, match.item]),
  ).values()];

  if (best.length !== 1) {
    return { status: "ambiguous", candidates: best.slice(0, 5), quantity };
  }

  const item = best[0]!;
  const optionMentions: VoiceOptionMention[] = [];
  for (const group of item.modifierGroups ?? []) {
    for (const choice of group.choices) {
      const labels = [choice.labelEn, choice.labelFr]
        .map(normalize)
        .filter((label) => label.length >= 3);
      if (labels.some((label) => normalized.includes(label))) {
        optionMentions.push({
          groupId: group.id,
          choiceId: choice.id,
          label: choice.labelEn,
          labelFr: choice.labelFr,
        });
      }
    }
  }

  return { status: "resolved", item, quantity, optionMentions };
}
