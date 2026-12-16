import { describe, expect, it } from "vitest";
import type { MenuItem } from "@/data/menu";
import { interpretVoiceOrder, interpretVoiceOrderCommand } from "@/lib/voice-order";

const poutine = {
  id: "poutine-classique",
  nameEn: "Classic Poutine",
  nameFr: "Poutine classique",
  aliasesEn: ["classic poutine"],
  aliasesFr: ["poutine classique"],
  aliasesEs: [],
  modifierGroups: [
    {
      id: "toppings",
      labelEn: "Toppings",
      labelFr: "Garnitures",
      required: false,
      min: 0,
      max: 3,
      choices: [
        { id: "bacon", labelEn: "Bacon", labelFr: "Bacon", priceDelta: 1 },
        { id: "cheese", labelEn: "Extra cheese", labelFr: "Extra fromage", priceDelta: 1 },
      ],
    },
  ],
} as unknown as MenuItem;

const pizza = {
  ...poutine,
  id: "pizza-classique",
  nameEn: "Classic Pizza",
  nameFr: "Pizza classique",
  aliasesEn: ["classic pizza"],
  aliasesFr: ["pizza classique"],
} as MenuItem;

describe("PPP voice order intent", () => {
  it("resolves one exact catalog item and extracts a bounded quantity", () => {
    const result = interpretVoiceOrder("I want two classic poutine", [poutine, pizza]);
    expect(result).toMatchObject({ status: "resolved", item: { id: poutine.id }, quantity: 2 });
  });

  it("does not silently choose one item from a compound multi-item request", () => {
    const result = interpretVoiceOrder("classic poutine and classic pizza", [poutine, pizza]);
    expect(result).toMatchObject({ status: "ambiguous" });
  });

  it("returns ambiguity instead of choosing between equally specific products", () => {
    const second = { ...poutine, id: "poutine-special" } as MenuItem;
    const result = interpretVoiceOrder("classic poutine please", [poutine, second]);
    expect(result).toMatchObject({ status: "ambiguous", quantity: 1 });
  });

  it("detects option mentions as suggestions but does not mutate selections", () => {
    const result = interpretVoiceOrder("classic poutine with bacon", [poutine]);
    expect(result.status).toBe("resolved");
    if (result.status === "resolved") {
      expect(result.optionMentions).toEqual([
        {
          groupId: "toppings",
          choiceId: "bacon",
          label: "Bacon",
          labelFr: "Bacon",
          labelEs: "tocino",
        },
      ]);
    }
  });

  it("parses a multi-item order into individually reviewable lines with spoken options", () => {
    const result = interpretVoiceOrderCommand(
      "two classic poutine with bacon and one classic pizza with extra cheese",
      [poutine, pizza],
    );
    expect(result.status).toBe("order");
    if (result.status === "order") {
      expect(result.lines).toHaveLength(2);
      expect(result.lines[0]).toMatchObject({ item: { id: poutine.id }, quantity: 2 });
      expect(result.lines[0]?.optionMentions.map((option) => option.choiceId)).toEqual(["bacon"]);
      expect(result.lines[1]).toMatchObject({ item: { id: pizza.id }, quantity: 1 });
      expect(result.lines[1]?.optionMentions.map((option) => option.choiceId)).toEqual(["cheese"]);
    }
  });

  it.each(["cancel", "annule", "cancelar"])("recognizes spoken cancellation: %s", (phrase) => {
    expect(interpretVoiceOrderCommand(phrase, [poutine])).toEqual({ status: "cancel" });
  });

  it.each(["confirm", "confirmer", "confirmar"])("recognizes spoken confirmation: %s", (phrase) => {
    expect(interpretVoiceOrderCommand(phrase, [poutine])).toEqual({ status: "confirm" });
  });

  it("matches Spanish spoken modifier names from the safe alias dictionary", () => {
    const result = interpretVoiceOrderCommand("dos classic poutine con tocino", [poutine]);
    expect(result.status).toBe("order");
    if (result.status === "order") {
      expect(result.lines[0]).toMatchObject({ quantity: 2 });
      expect(result.lines[0]?.optionMentions[0]).toMatchObject({
        choiceId: "bacon",
        labelEs: "tocino",
      });
    }
  });

  it("does not invent a product for vague or unknown speech", () => {
    expect(interpretVoiceOrder("something tasty please", [poutine])).toMatchObject({
      status: "unmatched",
      quantity: 1,
    });
  });

  it.each([
    ["deux classic poutine", 2],
    ["I want two classic poutine", 2],
    ["Je voudrais deux classic poutine", 2],
    ["3 classic poutine", 3],
    ["tres classic poutine", 3],
  ])("understands quantity in %s", (transcript, quantity) => {
    expect(interpretVoiceOrder(transcript, [poutine])).toMatchObject({
      status: "resolved",
      quantity,
    });
  });

  it("requires whole-word catalog matches and rejects partial product words", () => {
    expect(interpretVoiceOrderCommand("classic poutineer", [poutine])).toEqual({
      status: "unmatched",
    });
  });

  it("detects repeated occurrences of the same item with separate options and quantities", () => {
    const result = interpretVoiceOrderCommand(
      "two classic poutine with bacon and one classic poutine without bacon",
      [poutine],
    );
    expect(result.status).toBe("order");
    if (result.status === "order") {
      expect(result.lines).toHaveLength(2);
      expect(result.lines[0]).toMatchObject({ quantity: 2 });
      expect(result.lines[0]?.optionMentions.map((option) => option.choiceId)).toEqual(["bacon"]);
      expect(result.lines[1]).toMatchObject({ quantity: 1 });
      expect(result.lines[1]?.optionMentions).toEqual([]);
    }
  });

  it.each([
    "classic poutine without bacon",
    "classic poutine no bacon",
    "classic poutine sans bacon",
    "classic poutine sin tocino",
    "classic poutine pas de bacon",
  ])("does not suggest a negated option: %s", (phrase) => {
    const result = interpretVoiceOrderCommand(phrase, [poutine]);
    expect(result.status).toBe("order");
    if (result.status === "order") expect(result.lines[0]?.optionMentions).toEqual([]);
  });

  it("suppresses a modifier suggestion when the same option is both requested and negated", () => {
    const result = interpretVoiceOrderCommand("classic poutine with bacon and without bacon", [
      poutine,
    ]);
    expect(result.status).toBe("order");
    if (result.status === "order") {
      expect(result.lines[0]?.optionMentions).toEqual([]);
    }
  });

  it("requires clarification when an unknown product appears in a compound order", () => {
    expect(
      interpretVoiceOrderCommand("classic poutine and mystery burger", [poutine, pizza]),
    ).toEqual({ status: "unmatched" });
  });

  it("requires clarification when unknown words trail a recognized product", () => {
    expect(interpretVoiceOrderCommand("classic poutine and something tasty", [poutine])).toEqual({
      status: "unmatched",
    });
  });

  it("keeps a positive option while excluding a separately negated option", () => {
    const result = interpretVoiceOrderCommand("classic poutine without bacon and extra cheese", [
      poutine,
    ]);
    expect(result.status).toBe("order");
    if (result.status === "order") {
      expect(result.lines[0]?.optionMentions.map((option) => option.choiceId)).toEqual(["cheese"]);
    }
  });

  it("does not match modifier names as partial words", () => {
    const result = interpretVoiceOrderCommand("classic poutine with baconized", [poutine]);
    expect(result).toEqual({ status: "unmatched" });
  });

  describe("real PPP catalogue shapes (French-only Clover sizes, shared aliases)", () => {
    const sizedPoutine = {
      ...poutine,
      aliasesEn: ["poutine", "fries"],
      aliasesFr: ["poutine", "frites"],
      modifierGroups: [
        {
          id: "size",
          labelEn: "Size",
          labelFr: "Format",
          required: true,
          min: 1,
          max: 1,
          choices: [
            { id: "petite", labelEn: "Petite", labelFr: "Petite", priceDelta: null },
            { id: "moyenne", labelEn: "Moyenne", labelFr: "Moyenne", priceDelta: null },
            { id: "grande", labelEn: "Grande", labelFr: "Grande", priceDelta: null },
          ],
        },
      ],
    } as unknown as MenuItem;
    const fries = {
      ...poutine,
      id: "frites-maison",
      nameEn: "House Fries",
      nameFr: "Frites maison",
      aliasesEn: ["poutine", "fries"],
      aliasesFr: ["poutine", "frites"],
      modifierGroups: [],
    } as unknown as MenuItem;
    const shish = {
      ...fries,
      id: "poutine-shish-taouk",
      nameEn: "Poutine Shish Taouk",
      nameFr: "Poutine Shish Taouk",
    } as unknown as MenuItem;
    const items = [sizedPoutine, fries, shish];

    it("prefers the exact French product name over a shorter shared alias", () => {
      const result = interpretVoiceOrderCommand("deux poutine classique", items);
      expect(result.status).toBe("order");
      if (result.status !== "order") return;
      expect(result.lines.map((line) => [line.item.id, line.quantity])).toEqual([
        ["poutine-classique", 2],
      ]);
    });

    it("keeps a bare shared alias ambiguous", () => {
      expect(interpretVoiceOrderCommand("poutine", items).status).toBe("ambiguous");
    });

    it("splits two exact products that share an alias", () => {
      const result = interpretVoiceOrderCommand(
        "one classic poutine and one poutine shish taouk",
        items,
      );
      expect(result.status).toBe("order");
      if (result.status !== "order") return;
      expect(result.lines.map((line) => line.item.id)).toEqual([
        "poutine-classique",
        "poutine-shish-taouk",
      ]);
    });

    it("maps English spoken sizes to the French-only size choice", () => {
      const result = interpretVoiceOrderCommand("two classic poutine large", items);
      expect(result.status).toBe("order");
      if (result.status !== "order") return;
      expect(result.lines[0]!.quantity).toBe(2);
      expect(result.lines[0]!.optionMentions.map((option) => option.choiceId)).toEqual(["grande"]);
    });

    it("keeps an option spoken before the first product", () => {
      const result = interpretVoiceOrderCommand("deux grande poutine classique", items);
      expect(result.status).toBe("order");
      if (result.status !== "order") return;
      expect(result.lines[0]!.optionMentions.map((option) => option.choiceId)).toEqual(["grande"]);
    });

    it("does not offer a size the product lacks", () => {
      const result = interpretVoiceOrderCommand("house fries large", items);
      expect(result.status).toBe("unmatched");
    });
  });
});
