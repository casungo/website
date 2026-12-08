import { defaultLang, ui } from "./ui";

export type UiLang = keyof typeof ui;

type DotPath<T> = {
  [Key in keyof T & string]: T[Key] extends string ? Key : `${Key}.${DotPath<T[Key]>}`;
}[keyof T & string];

export type UiTranslationKey = DotPath<(typeof ui)[typeof defaultLang]>;

export function getSafeLocale(lang: string | undefined): UiLang {
  return lang !== undefined && Object.hasOwn(ui, lang) ? (lang as UiLang) : defaultLang;
}

export function getNestedValue(obj: unknown, path: string): string | undefined {
  const value = path.split(".").reduce<unknown>((current, key) => {
    if (current !== null && typeof current === "object" && Object.hasOwn(current, key)) {
      return (current as Record<string, unknown>)[key];
    }

    return undefined;
  }, obj);

  return typeof value === "string" ? value : undefined;
}

export function useTranslations(lang: string | undefined): (key: UiTranslationKey) => string {
  const translations = ui[getSafeLocale(lang)];
  return (key) => getNestedValue(translations, key) ?? getNestedValue(ui[defaultLang], key) ?? key;
}
