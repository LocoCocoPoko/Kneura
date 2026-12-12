import { describe, expect, it } from "vitest";
import {
  findMatchingVoice,
  splitIntoReadAlongPhrases,
  type MinimalSpeechVoice,
} from "./voiceEngine";

describe("voiceEngine", () => {
  const sampleVoices: MinimalSpeechVoice[] = [
    { name: "English US", lang: "en-US", localService: true },
    { name: "English India", lang: "en-IN", localService: true },
    { name: "Hindi India", lang: "hi-IN", localService: true },
  ];

  it("prefers exact en-IN match for English", () => {
    const match = findMatchingVoice(sampleVoices, "en-IN");
    expect(match?.name).toBe("English India");
  });

  it("never falls back to an unrelated language voice when ml-IN is missing", () => {
    const match = findMatchingVoice(sampleVoices, "ml-IN");
    expect(match).toBeNull();
  });

  it("matches genuine ml-IN or ml voices when installed", () => {
    const withMl: MinimalSpeechVoice[] = [
      ...sampleVoices,
      { name: "Malayalam India", lang: "ml-IN", localService: false },
    ];
    const match = findMatchingVoice(withMl, "ml-IN");
    expect(match?.name).toBe("Malayalam India");
  });

  it("splits multi-sentence instructions into short read-along phrases", () => {
    const phrases = splitIntoReadAlongPhrases([
      "Sit near the front half of a sturdy chair. Keep both feet flat on the floor.",
      "Stand smoothly to a comfortable upright position.",
    ]);
    expect(phrases).toHaveLength(3);
    expect(phrases[0]).toContain("sturdy chair");
  });
});
