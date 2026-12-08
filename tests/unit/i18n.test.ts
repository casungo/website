import assert from "node:assert/strict";
import { ui } from "@i18n/ui";
import { getSafeLocale, useTranslations, type UiTranslationKey } from "@i18n/utils";
import { describe, expect, it } from "vitest";

interface Translations {
  [key: string]: string | Translations;
}

function translationLeaves(translations: Translations, prefix = ""): [string, string][] {
  return Object.entries(translations).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return typeof value === "string" ? [[path, value]] : translationLeaves(value, path);
  });
}

describe("translation dictionaries", () => {
  it("have the same leaf keys in English and Italian", () => {
    const englishKeys = translationLeaves(ui.en).map(([key]) => key);
    const italianKeys = translationLeaves(ui.it).map(([key]) => key);

    expect(englishKeys).not.toHaveLength(0);
    expect(englishKeys.sort()).toEqual(italianKeys.sort());
  });

  it.each(["en", "it"] as const)("has no blank strings in %s", (locale) => {
    const blankKeys = translationLeaves(ui[locale])
      .filter(([, value]) => !value.trim())
      .map(([key]) => key);

    expect(blankKeys).toEqual([]);
  });
});

describe("getSafeLocale", () => {
  it.each([
    ["en", "en"],
    ["it", "it"],
    [undefined, "it"],
    ["fr", "it"],
    ["constructor", "it"],
  ])("resolves %j to %j", (locale, expected) => {
    expect(getSafeLocale(locale)).toBe(expected);
  });
});

describe("useTranslations", () => {
  it.each([
    ["en", "Contact Me"],
    ["it", "Contattami"],
    [undefined, "Contattami"],
    ["fr", "Contattami"],
  ])("translates a nested key for %j", (locale, expected) => {
    expect(useTranslations(locale)("navbar.contact")).toBe(expected);
  });

  it("falls back to the Italian string when an English key is missing at runtime", () => {
    const contact = Object.getOwnPropertyDescriptor(ui.en.navbar, "contact");
    assert.ok(contact);
    expect(Reflect.deleteProperty(ui.en.navbar, "contact")).toBe(true);

    try {
      expect(useTranslations("en")("navbar.contact")).toBe("Contattami");
    } finally {
      Object.defineProperty(ui.en.navbar, "contact", contact);
    }
  });

  it("returns the key when both locales are missing a runtime translation", () => {
    const missingKey = "navbar.missing" as UiTranslationKey;

    expect(useTranslations("en")(missingKey)).toBe(missingKey);
  });
});
