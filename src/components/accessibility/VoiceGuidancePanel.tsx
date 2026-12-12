"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import {
  findMatchingVoice,
  splitIntoReadAlongPhrases,
} from "@/lib/speech/voiceEngine";

interface VoiceGuidancePanelProps {
  title?: string;
  items: string[];
  compact?: boolean;
}

type PlaybackState = "idle" | "speaking" | "paused";

export function VoiceGuidancePanel({
  title,
  items,
  compact = false,
}: VoiceGuidancePanelProps) {
  const { locale } = useKneura();
  const phrases = useMemo(() => splitIntoReadAlongPhrases(items), [items]);

  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const [matchedVoice, setMatchedVoice] = useState<SpeechSynthesisVoice | null>(null);
  const [voicesChecked, setVoicesChecked] = useState<boolean>(false);
  const [playback, setPlayback] = useState<PlaybackState>("idle");
  const [activePhraseIdx, setActivePhraseIdx] = useState<number>(0);
  const [showReadAlong, setShowReadAlong] = useState<boolean>(false);

  const speakingTokenRef = useRef<number>(0);

  // Discover voices & listen for async voiceschanged
  useEffect(() => {
    if (
      typeof window === "undefined" ||
      !("speechSynthesis" in window) ||
      typeof window.SpeechSynthesisUtterance === "undefined"
    ) {
      setSpeechSupported(false);
      setMatchedVoice(null);
      setVoicesChecked(true);
      return;
    }

    setSpeechSupported(true);

    const updateVoices = () => {
      try {
        const list = window.speechSynthesis.getVoices();
        const found = findMatchingVoice(list, locale.code);
        setMatchedVoice(found);
        setVoicesChecked(true);
      } catch {
        setMatchedVoice(null);
        setVoicesChecked(true);
      }
    };

    updateVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", updateVoices);
    const timer = window.setTimeout(updateVoices, 350);

    return () => {
      window.clearTimeout(timer);
      window.speechSynthesis.removeEventListener?.("voiceschanged", updateVoices);
    };
  }, [locale.code]);

  const stopSpeech = useCallback(() => {
    speakingTokenRef.current += 1;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        // Ignore browser cancel errors
      }
    }
    setPlayback("idle");
  }, []);

  // Stop speech cleanly when locale or items change or component unmounts
  useEffect(() => {
    stopSpeech();
    setActivePhraseIdx(0);
    return () => {
      stopSpeech();
    };
  }, [locale.code, items, stopSpeech]);

  const speakFromIndex = useCallback(
    (startIndex: number) => {
      if (!speechSupported || !matchedVoice || phrases.length === 0) return;

      stopSpeech();
      const token = speakingTokenRef.current;

      const speakNext = (idx: number) => {
        if (speakingTokenRef.current !== token) return;
        if (idx >= phrases.length) {
          setPlayback("idle");
          return;
        }
        setActivePhraseIdx(idx);
        const utterance = new window.SpeechSynthesisUtterance(phrases[idx]);
        utterance.lang = locale.code;
        utterance.voice = matchedVoice;
        utterance.rate = 0.95;

        utterance.onend = () => {
          if (speakingTokenRef.current === token) {
            speakNext(idx + 1);
          }
        };
        utterance.onerror = () => {
          if (speakingTokenRef.current === token) {
            setPlayback("idle");
          }
        };

        try {
          window.speechSynthesis.speak(utterance);
        } catch {
          setPlayback("idle");
        }
      };

      setPlayback("speaking");
      speakNext(startIndex);
    },
    [locale.code, matchedVoice, phrases, speechSupported, stopSpeech]
  );

  const handlePlay = () => {
    if (playback === "paused" && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.resume();
      setPlayback("speaking");
      return;
    }
    speakFromIndex(activePhraseIdx >= phrases.length ? 0 : activePhraseIdx);
  };

  const handlePause = () => {
    if (playback !== "speaking") return;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.pause();
      setPlayback("paused");
    }
  };

  const handleReplay = () => {
    speakFromIndex(0);
  };

  const voiceAvailable = speechSupported && matchedVoice !== null;
  const fallbackActive = voicesChecked && !voiceAvailable;
  const readAlongVisible = fallbackActive || showReadAlong;

  const unavailableNotice = !speechSupported
    ? locale.voice.unsupportedNotice
    : locale.code === "ml-IN"
      ? locale.voice.malayalamUnavailableNotice
      : locale.voice.englishUnavailableNotice;

  const buttonCompact = "inline-flex items-center gap-1.5 text-xs";

  return (
    <section
      aria-label={title ?? locale.voice.heading}
      className={`${compact ? "space-y-3 border-t border-[#E5E7EB] pt-5" : "space-y-4 border-y border-[#E5E7EB] py-5"}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {voiceAvailable ? (
            <Volume2 className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4 text-[#6B7280]" aria-hidden="true" />
          )}
          <h3 className="text-sm font-semibold text-[#111827]">
            {title ?? locale.voice.heading}
          </h3>
          <span className="rounded border border-[#E5E7EB] bg-[#F9FAFB] px-2 py-0.5 font-mono text-[11px] text-[#6B7280]">
            {locale.code}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowReadAlong((prev) => !prev)}
          aria-pressed={showReadAlong}
          className={`secondary-button ${buttonCompact}`}
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{locale.voice.readAlongModeTitle}</span>
        </button>
      </div>

      {/* Speech controls when a matching language voice is genuinely available */}
      {voiceAvailable ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {playback === "speaking" ? (
              <button type="button" onClick={handlePause} className={`primary-button ${buttonCompact}`}>
                <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{locale.voice.pause}</span>
              </button>
            ) : (
              <button type="button" onClick={handlePlay} className={`primary-button ${buttonCompact}`}>
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{playback === "paused" ? locale.voice.resume : locale.voice.play}</span>
              </button>
            )}

            <button type="button" onClick={handleReplay} className={`secondary-button ${buttonCompact}`}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale.voice.replay}</span>
            </button>

            <button
              type="button"
              disabled={playback === "idle"}
              onClick={stopSpeech}
              className={`secondary-button ${buttonCompact} disabled:opacity-50`}
            >
              <Square className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale.voice.stop}</span>
            </button>
          </div>
          <p className="text-[11px] text-[#6B7280]">
            {locale.voice.voiceMatchedLabel}{" "}
            <span className="font-mono font-medium text-[#374151]">
              {matchedVoice.name} ({matchedVoice.lang})
            </span>
          </p>
        </div>
      ) : (
        voicesChecked && (
          <div role="status" data-testid="voice-unavailable-notice" className="neutral-strip text-xs leading-relaxed text-[#4B5563]">
            {unavailableNotice}
          </div>
        )
      )}

      {/* Visual read-along mode (always shown automatically on fallback, or on demand) */}
      {readAlongVisible && phrases.length > 0 && (
        <div data-testid="visual-read-along" className="space-y-3 border-t border-[#E5E7EB] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#111827]">{locale.voice.readAlongModeTitle}</p>
              <p className="mt-0.5 text-[11px] text-[#6B7280]">{locale.voice.readAlongHint}</p>
            </div>
            <span className="rounded border border-[#E5E7EB] px-2 py-0.5 font-mono text-xs tabular-nums text-[#4B5563]">
              {locale.voice.phraseCounterLabel} {activePhraseIdx + 1} / {phrases.length}
            </span>
          </div>

          {/* Highlighted active phrase */}
          <div className="border-l-2 border-[#0F766E] bg-[#F9FAFB] px-4 py-3 text-sm font-medium leading-relaxed text-[#111827]">
            {phrases[activePhraseIdx]}
          </div>

          {/* Next, previous, restart controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={activePhraseIdx === 0}
              onClick={() => setActivePhraseIdx((i) => Math.max(0, i - 1))}
              className={`secondary-button ${buttonCompact} disabled:opacity-45`}
            >
              <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale.voice.previousPhrase}</span>
            </button>

            <button
              type="button"
              disabled={activePhraseIdx >= phrases.length - 1}
              onClick={() => setActivePhraseIdx((i) => Math.min(phrases.length - 1, i + 1))}
              className={`secondary-button ${buttonCompact} disabled:opacity-45`}
            >
              <span>{locale.voice.nextPhrase}</span>
              <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setActivePhraseIdx(0)}
              className={`secondary-button ${buttonCompact}`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{locale.voice.restartReadAlong}</span>
            </button>
          </div>

          {/* Complete text remains visible below */}
          <div className="space-y-1.5 border-t border-[#E5E7EB] pt-3">
            <p className="text-[11px] font-medium text-[#6B7280]">{locale.voice.fullTextVisibleLabel}</p>
            <div className="divide-y divide-[#F3F4F6]">
              {phrases.map((phrase, idx) => (
                <button
                  key={`${idx}-${phrase.slice(0, 16)}`}
                  type="button"
                  aria-current={idx === activePhraseIdx ? "true" : undefined}
                  onClick={() => setActivePhraseIdx(idx)}
                  className={`block w-full py-2 text-left text-xs leading-relaxed transition-colors sm:text-sm ${
                    idx === activePhraseIdx
                      ? "font-medium text-[#0F766E]"
                      : "text-[#4B5563] hover:text-[#111827]"
                  }`}
                >
                  {phrase}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
