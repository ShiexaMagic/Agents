import type { Locale } from "./config";
import { en } from "./dictionaries/en";
import { ka } from "./dictionaries/ka";

/**
 * UI strings (navigation, buttons, form labels, error messages).
 * Page CONTENT (shows, courses, team, texts) lives in src/content/.
 */
const dictionaries = { ka, en } as const;

export type Dictionary = typeof en;

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
