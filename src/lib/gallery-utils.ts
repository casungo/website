export function splitInstagramUsernames(text: string): string[] {
  return text.split(/(@[a-zA-Z0-9_.]+)/g).filter(Boolean);
}

export function isInstagramUsername(text: string): boolean {
  return /^@[a-zA-Z0-9_.]+$/.test(text);
}

export function formatGalleryDate(date: number | Date, locale = "it-IT"): string {
  return new Intl.DateTimeFormat(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  }).format(date);
}
