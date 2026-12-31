import en from "./en";
import uk from "./uk";

export type Locale = "en" | "uk";

export const dictionaries = { en, uk } as const;
export type Dictionary = typeof en;