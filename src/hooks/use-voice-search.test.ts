import { describe, expect, it } from "vitest";
import { speechRecognitionLanguage } from "./use-voice-search";

describe("PPP voice search locale", () => {
  it.each([
    ["en", "en-CA"],
    ["fr", "fr-CA"],
    ["es", "es"],
  ] as const)("maps %s to the matching speech locale", (lang, expected) => {
    expect(speechRecognitionLanguage(lang)).toBe(expected);
  });
});
