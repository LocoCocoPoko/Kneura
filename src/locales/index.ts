import type { SupportedLanguageCode } from "@/lib/storage/types";
import { enIN } from "./en-IN";
import { mlIN } from "./ml-IN";
import type { ActiveLocaleCode, LocaleDictionary } from "./types";

export type { ActiveLocaleCode, LocaleDictionary } from "./types";

export const LOCALES: Record<ActiveLocaleCode, LocaleDictionary> = {
  "en-IN": enIN,
  "ml-IN": mlIN,
};

export function resolveLocale(lang: SupportedLanguageCode): LocaleDictionary {
  if (lang === "ml") return mlIN;
  return enIN;
}
