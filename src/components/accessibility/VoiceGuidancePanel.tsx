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

  return (
    <section
      aria-label={title ?? locale.voice.heading}
      className={`rounded-2xl border border-[#BDDDE0] bg-[#F3F9FA] ${
        compact ? "p-4 space-y-3" : "p-5 space-y-4"
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {voiceAvailable ? (
            <Volume2 className="h-4 w-4 text-[#0F5C63]" />
          ) : (
            <VolumeX className="h-4 w-4 text-amber-700" />
          )}
          <h3 className="font-heading text-sm sm:text-base font-bold text-slate-900">
            {title ?? locale.voice.heading}
          </h3>
          <span className="rounded-md border border-[#BDDDE0] bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F5C63]">
            {locale.code}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setShowReadAlong((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#0F5C63]" />
          <span>{locale.voice.readAlongModeTitle}</span>
        </button>
      </div>

      {/* Speech controls when a matching language voice is genuinely available */}
      {voiceAvailable ? (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            {playback === "speaking" ? (
              <button
                type="button"
                onClick={handlePause}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C63] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B474D] cursor-pointer"
              >
                <Pause className="h-3.5 w-3.5" />
                <span>{locale.voice.pause}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlay}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F5C63] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B474D] cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>
                  {playback === "paused" ? locale.voice.resume : locale.voice.play}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{locale.voice.replay}</span>
            </button>

            <button
              type="button"
              disabled={playback === "idle"}
              onClick={stopSpeech}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 cursor-pointer"
            >
              <Square className="h-3.5 w-3.5" />
              <span>{locale.voice.stop}</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-600">
            {locale.voice.voiceMatchedLabel}{" "}
            <span className="font-mono font-semibold text-slate-800">
              {matchedVoice.name} ({matchedVoice.lang})
            </span>
          </p>
        </div>
      ) : (
        voicesChecked && (
          <div
            role="status"
            data-testid="voice-unavailable-notice"
            className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs font-medium text-amber-900"
          >
            {unavailableNotice}
          </div>
        )
      )}

      {/* Visual Read-Along Mode (always shown automatically on fallback, or on demand) */}
      {readAlongVisible && phrases.length > 0 && (
        <div
          data-testid="visual-read-along"
          className="rounded-xl border border-slate-200 bg-white p-4 space-y-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#0F5C63]">
                {locale.voice.readAlongModeTitle}
              </p>
              <p className="text-[11px] text-slate-500">{locale.voice.readAlongHint}</p>
            </div>
            <span className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-700">
              {locale.voice.phraseCounterLabel} {activePhraseIdx + 1} / {phrases.length}
            </span>
          </div>

          {/* Highlighted active phrase */}
          <div className="rounded-lg border-2 border-[#0F5C63] bg-[#EAF4F5]/70 px-4 py-3 text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
            {phrases[activePhraseIdx]}
          </div>

          {/* Next, Previous, Restart controls */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={activePhraseIdx === 0}
              onClick={() => setActivePhraseIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-45 cursor-pointer"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>{locale.voice.previousPhrase}</span>
            </button>

            <button
              type="button"
              disabled={activePhraseIdx >= phrases.length - 1}
              onClick={() =>
                setActivePhraseIdx((i) => Math.min(phrases.length - 1, i + 1))
              }
              className="inline-flex items-center gap-1 rounded-lg bg-[#0F5C63] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0B474D] disabled:opacity-45 cursor-pointer"
            >
              <span>{locale.voice.nextPhrase}</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setActivePhraseIdx(0)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{locale.voice.restartReadAlong}</span>
            </button>
          </div>

          {/* Complete text remains visible below */}
          <div className="border-t border-slate-100 pt-3 space-y-1.5">
            <p className="text-[11px] font-semibold text-slate-500">
              {locale.voice.fullTextVisibleLabel}
            </p>
            <div className="space-y-1">
              {phrases.map((phrase, idx) => (
                <p
                  key={`${idx}-${phrase.slice(0, 16)}`}
                  onClick={() => setActivePhraseIdx(idx)}
                  className={`rounded-md px-2.5 py-1 text-xs sm:text-sm leading-relaxed cursor-pointer transition-colors ${
                    idx === activePhraseIdx
                      ? "bg-[#EAF4F5] font-semibold text-[#0F5C63]"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {phrase}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
