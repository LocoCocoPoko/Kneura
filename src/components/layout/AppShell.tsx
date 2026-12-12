"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AlertTriangle,
  Globe,
  Menu,
  Presentation,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { useKneura } from "@/context/KneuraProvider";
import { BrandMark } from "./BrandMark";

function isRouteActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  const normalized = pathname.endsWith("/") && pathname !== "/" ? pathname.slice(0, -1) : pathname;
  if (href === "/") return normalized === "/";
  return normalized === href || normalized.startsWith(`${href}/`);
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const {
    state,
    locale,
    hydrated,
    recoveredFromCorruption,
    toggleDemoMode,
    resetDemoData,
    setLanguagePreference,
  } = useKneura();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetFeedback, setResetFeedback] = useState(false);

  const primaryNav = [
    { href: "/", label: locale.nav.dashboard },
    { href: "/prevention", label: locale.nav.prevention },
    { href: "/movement-analysis", label: locale.nav.movementAnalysis },
    { href: "/injuries", label: locale.nav.injuryEducation },
    { href: "/exercises", label: locale.nav.exercises },
    { href: "/recovery", label: locale.nav.recovery },
    { href: "/accessibility", label: locale.nav.accessibility },
  ] as const;

  const demoJumpLinks = [
    { href: "/", label: locale.nav.dashboard },
    { href: "/prevention", label: locale.nav.prevention },
    { href: "/injuries", label: locale.nav.injuryEducation },
    { href: "/exercises", label: locale.nav.exercises },
    { href: "/movement-analysis", label: locale.nav.movementAnalysis },
    { href: "/recovery", label: locale.nav.recovery },
    { href: "/accessibility", label: locale.nav.accessibility },
    { href: "/safety-screen", label: locale.nav.safetyGate },
  ] as const;

  const handleResetDemo = () => {
    resetDemoData();
    setResetFeedback(true);
    setTimeout(() => setResetFeedback(false), 2200);
  };

  const hasRealUrgentLock =
    hydrated && state.realSafety.status === "URGENT_MEDICAL_ASSESSMENT";
  const isMalayalam = state.preferences.language === "ml";

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F9FA] text-slate-900">
      {/* Top Clinical Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/90 bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 sm:px-6 h-16">
          <Link
            href="/"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5C63] rounded-lg shrink-0"
            onClick={() => setMobileOpen(false)}
          >
            <BrandMark />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex flex-1 min-w-0 items-center justify-center gap-0"
          >
            {primaryNav.map((item) => {
              const active = isRouteActive(pathname, item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`min-w-0 whitespace-normal break-words text-center leading-tight px-1 2xl:px-2.5 py-1.5 rounded-lg text-[11px] 2xl:text-[13px] font-medium transition-colors ${
                    active
                      ? "bg-[#EAF4F5] text-[#0F5C63]"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Language Toggle (EN/ML) + Safety Gate + Demo toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Global English / Malayalam Language Toggle */}
            <div
              role="group"
              aria-label="Language selection"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            >
              <button
                type="button"
                data-testid="lang-toggle-en"
                aria-pressed={!isMalayalam}
                onClick={() => setLanguagePreference("en")}
                className={`rounded-md px-2 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                  !isMalayalam
                    ? "bg-[#0F5C63] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                data-testid="lang-toggle-ml"
                aria-pressed={isMalayalam}
                onClick={() => setLanguagePreference("ml")}
                className={`rounded-md px-2 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                  isMalayalam
                    ? "bg-[#0F5C63] text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                മലയാളം
              </button>
            </div>

            <Link
              href="/safety-screen"
              className={`hidden sm:inline-flex items-center gap-1 whitespace-nowrap rounded-lg border px-2 py-1.5 text-[11.5px] font-medium transition-colors ${
                hasRealUrgentLock
                  ? "border-red-300 bg-red-50 text-red-800 hover:bg-red-100"
                  : isRouteActive(pathname, "/safety-screen")
                    ? "border-[#0F5C63] bg-[#0F5C63] text-white"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#0F5C63]/40 hover:text-[#0F5C63]"
              }`}
            >
              {hasRealUrgentLock ? (
                <AlertTriangle className="h-3.5 w-3.5 text-red-700" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" />
              )}
              <span>
                {hasRealUrgentLock ? locale.nav.urgentNotice : locale.nav.safetyGate}
              </span>
            </Link>

            {/* Subtle Quick Demo Mode Toggle */}
            <button
              type="button"
              role="switch"
              aria-checked={state.demoMode}
              aria-label="Toggle Quick Demo Mode"
              onClick={toggleDemoMode}
              className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                state.demoMode
                  ? "border-[#0F5C63]/40 bg-[#EAF4F5] text-[#0F5C63]"
                  : "border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-800"
              }`}
              title="Toggle Quick Demo Mode for rapid pitch navigation with isolated sample data"
            >
              <Presentation className="h-3.5 w-3.5" />
              <span className="hidden 2xl:inline">{locale.nav.demo}</span>
              <span
                className={`relative inline-flex h-4 w-7 items-center rounded-full transition-colors ${
                  state.demoMode ? "bg-[#0F5C63]" : "bg-slate-300"
                }`}
              >
                <span
                  className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${
                    state.demoMode ? "translate-x-3.5" : "translate-x-0.5"
                  }`}
                />
              </span>
            </button>

            {/* Tablet/Mobile menu toggle */}
            <button
              type="button"
              aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((open) => !open)}
              className="xl:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Tablet/Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="xl:hidden border-t border-slate-200 bg-white px-4 py-3 space-y-2.5">
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {primaryNav.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-sm font-medium ${
                      active
                        ? "bg-[#EAF4F5] text-[#0F5C63]"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              <Link
                href="/safety-screen"
                onClick={() => setMobileOpen(false)}
                className={`rounded-lg px-3 py-2 text-sm font-medium ${
                  hasRealUrgentLock
                    ? "bg-red-50 text-red-800 border border-red-200"
                    : "bg-slate-100 text-slate-800"
                }`}
              >
                {locale.nav.safetyGate}
              </Link>
            </nav>
            <div className="flex items-center gap-2 text-xs text-slate-500 pt-1 border-t border-slate-100">
              <Globe className="h-3.5 w-3.5 text-[#0F5C63]" />
              <span>{locale.nativeName}</span>
            </div>
          </div>
        )}
      </header>

      {/* Quick Demo Mode Pitch Jump Bar (clearly labelled, isolated sample mode) */}
      {hydrated && state.demoMode && (
        <div
          role="region"
          aria-label="Quick Demo Mode navigation"
          className="border-b border-[#BDDDE0] bg-[#EDF6F7]"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#0F5C63] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
                {locale.nav.quickDemoBadge}
              </span>
              <span className="text-xs text-slate-600 mr-1">
                {locale.nav.isolatedSampleActive}
              </span>
              {demoJumpLinks.map((link) => {
                const active = isRouteActive(pathname, link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`rounded-md px-2 py-1 text-xs font-medium transition-colors ${
                      active
                        ? "bg-white text-[#0F5C63] shadow-xs border border-[#BDDDE0]"
                        : "text-slate-700 hover:bg-white/80 hover:text-[#0F5C63]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <button
              type="button"
              onClick={handleResetDemo}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#BDDDE0] bg-white px-2.5 py-1 text-xs font-medium text-[#0F5C63] hover:bg-[#EAF4F5] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              <span>
                {resetFeedback ? locale.nav.demoDataReset : locale.nav.resetDemoData}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Persistent Urgent Real-Session Banner — NEVER hidden or overridden by Quick Demo Mode */}
      {hasRealUrgentLock && (
        <div
          role="alert"
          className="border-b border-red-300 bg-red-50 text-red-900"
        >
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 py-2.5 text-sm">
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle className="h-4 w-4 shrink-0 text-red-700" />
              <span>
                {locale.nav.urgentBannerText}
                {state.demoMode ? locale.nav.urgentBannerDemoNote : ""}
              </span>
            </div>
            <Link
              href="/safety-screen"
              className="rounded-md border border-red-300 bg-white px-2.5 py-1 text-xs font-semibold text-red-800 hover:bg-red-100"
            >
              {locale.nav.viewWarningDetails}
            </Link>
          </div>
        </div>
      )}

      {/* Storage recovery subtle notice if corrupted localStorage was safely healed */}
      {hydrated && recoveredFromCorruption && (
        <div className="border-b border-amber-200 bg-amber-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2 text-xs text-amber-900">
            Stored browser data could not be read cleanly and was safely restored to default settings.
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 py-8">
        {children}
      </main>

      {/* Clinical Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-slate-500">
          <div>
            <p className="font-semibold text-slate-700">
              KNEURA — Knee Neural Understanding &amp; Rehabilitation Assistant
            </p>
            <p className="mt-1">
              {locale.dashboard.tagline} · {locale.translationDisclaimer}
            </p>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-slate-600">
            <Link href="/prevention" className="hover:text-[#0F5C63]">
              {locale.nav.prevention}
            </Link>
            <Link href="/movement-analysis" className="hover:text-[#0F5C63]">
              {locale.nav.movementAnalysis}
            </Link>
            <Link href="/injuries" className="hover:text-[#0F5C63]">
              {locale.nav.injuryEducation}
            </Link>
            <Link href="/exercises" className="hover:text-[#0F5C63]">
              {locale.nav.exercises}
            </Link>
            <Link href="/recovery" className="hover:text-[#0F5C63]">
              {locale.nav.recovery}
            </Link>
            <Link href="/accessibility" className="hover:text-[#0F5C63]">
              {locale.nav.accessibility}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
