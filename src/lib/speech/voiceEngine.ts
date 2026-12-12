import type { ActiveLocaleCode } from "@/locales/types";

export interface MinimalSpeechVoice {
  name: string;
  lang: string;
  localService?: boolean;
  default?: boolean;
}

/**
 * Strictly selects a voice that genuinely matches the requested locale (en-IN or ml-IN).
 * Priority: exact locale match (e.g. ml-IN / en-IN) -> same base language (e.g. ml / en-*).
 * NEVER returns a voice from an unrelated language.
 */
export function findMatchingVoice<T extends MinimalSpeechVoice>(
  voices: readonly T[],
  locale: ActiveLocaleCode
): T | null {
  if (!voices || voices.length === 0) return null;

  const targetFull = locale.toLowerCase();
  const targetBase = targetFull.split("-")[0];

  const normalized = voices.map((voice) => ({
    voice,
    lang: (voice.lang || "").replace("_", "-").toLowerCase().trim(),
  }));

  // 1. Exact locale match (e.g., ml-in or en-in)
  const exact = normalized.find((v) => v.lang === targetFull);
  if (exact) return exact.voice;

  // 2. Same primary language subtag (e.g., ml, ml-*, en-gb, en-us)
  const baseMatches = normalized.filter(
    (v) => v.lang === targetBase || v.lang.startsWith(`${targetBase}-`)
  );
  if (baseMatches.length > 0) {
    // Prefer local service voice when available
    const local = baseMatches.find((v) => v.voice.localService);
    return (local ?? baseMatches[0]).voice;
  }

  // Strictly no cross-language fallback
  return null;
}

/**
 * Splits guidance strings into short, readable phrases for Visual Read-Along Mode.
 */
export function splitIntoReadAlongPhrases(items: readonly string[]): string[] {
  const phrases: string[] = [];
  for (const raw of items) {
    const cleaned = raw.trim();
    if (!cleaned) continue;
    // Split long paragraphs on sentence boundaries while keeping short steps intact
    const parts = cleaned
      .split(/(?<=[.!?।])\s+/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length > 0) {
      phrases.push(...parts);
    } else {
      phrases.push(cleaned);
    }
  }
  return phrases;
}
