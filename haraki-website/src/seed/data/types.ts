/** A value that exists once per language. */
export type Localized<T = string> = { ka: T; en: T };

export const loc = (ka: string, en: string): Localized => ({ ka, en });
