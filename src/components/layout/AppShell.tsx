"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  Compass,
  Globe,
  HeartPulse,
  Home,
  Menu,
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
  const { state, locale, hydrated, recoveredFromCorruption, toggleDemoMode, resetDemoData, setLanguagePreference } = useKneura();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetFeedback, setResetFeedback] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  // Keep white navigation legible after the hero scrolls out of view.
  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 32);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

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

  const hasRealUrgentLock = hydrated && state.realSafety.status === "URGENT_MEDICAL_ASSESSMENT";
  const isMalayalam = state.preferences.language === "ml";

  const mobileBottomNav = [
    { href: "/", label: isMalayalam ? "ഹോം" : "Home", icon: Home },
    { href: "/injuries", label: isMalayalam ? "3D പരിക്ക്" : "3D Injuries", icon: Compass },
    { href: "/safety-screen", label: isMalayalam ? "സുരക്ഷ" : "Safety", icon: ShieldCheck, alert: hasRealUrgentLock },
    { href: "/movement-analysis", label: isMalayalam ? "ചലനം" : "Movement", icon: Activity },
    { href: "/recovery", label: isMalayalam ? "വീണ്ടെടുക്കൽ" : "Recovery", icon: HeartPulse },
  ] as const;

  return (
    <div className={`flex min-h-screen flex-col bg-[#DCE7F8] text-slate-900 ${isHome ? "home-shell" : ""}`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-sm">{isMalayalam ? "പ്രധാന ഉള്ളടക്കത്തിലേക്ക്" : "Skip to content"}</a>
      <header
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${isHome ? "home-glass-nav border-white/20 bg-white/10 text-white" : "border-blue-200/70 bg-white/90"}`}
        style={isHome && scrolled ? { backgroundColor: "rgba(10, 86, 194, 0.92)" } : undefined}
      >
        <div data-testid="product-header" className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1.5 px-2.5 sm:gap-2 sm:px-6 xl:gap-6">
          <Link href="/" className="min-w-0 shrink-0 rounded-md" onClick={() => setMobileOpen(false)} aria-label="KNEURA">
            <BrandMark compact light={isHome} />
          </Link>

          <nav aria-label="Primary navigation" className="desktop-nav hidden min-w-0 flex-1 items-center justify-center gap-2 xl:flex">
            {primaryNav.map((item) => {
              const active = isRouteActive(pathname, item.href);
              const colors = isHome
                ? active ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10 hover:text-white"
                : active ? "bg-blue-50 text-[#0F766E]" : "text-slate-500 hover:bg-blue-50 hover:text-slate-900";
              return (
                <Link key={item.href} href={item.href} aria-current={active ? "page" : undefined}
                  className={`shrink-0 whitespace-nowrap rounded-md px-2 py-1.5 font-medium transition-colors ${isMalayalam ? "text-[11px]" : "text-xs"} ${colors}`}>
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-1 sm:gap-2">
            <div role="group" aria-label="Language selection" className={`inline-flex shrink-0 rounded-lg border p-0.5 ${isHome ? "border-white/25 bg-white/10" : "border-blue-200/70 bg-blue-50/60"}`}>
              <button type="button" data-testid="lang-toggle-en" aria-pressed={!isMalayalam} onClick={() => setLanguagePreference("en")}
                className={`cursor-pointer rounded-md px-1.5 py-1 text-[10px] font-medium transition-colors sm:px-2 sm:text-[11px] ${isHome ? !isMalayalam ? "bg-white/20 text-white" : "text-white/80 hover:text-white" : !isMalayalam ? "bg-white text-[#0F766E]" : "text-slate-500 hover:text-slate-900"}`}>EN</button>
              <button type="button" data-testid="lang-toggle-ml" aria-pressed={isMalayalam} onClick={() => setLanguagePreference("ml")}
                className={`cursor-pointer rounded-md px-1.5 py-1 text-[10px] font-medium transition-colors sm:px-2 sm:text-[11px] ${isHome ? isMalayalam ? "bg-white/20 text-white" : "text-white/80 hover:text-white" : isMalayalam ? "bg-white text-[#0F766E]" : "text-slate-500 hover:text-slate-900"}`}>മലയാളം</button>
            </div>
            <Link href="/safety-screen" title={hasRealUrgentLock ? locale.nav.urgentNotice : locale.nav.safetyGate}
              className={`hidden items-center gap-1 whitespace-nowrap rounded-md border px-2 py-1.5 text-[11px] font-medium transition-colors md:inline-flex ${isHome ? hasRealUrgentLock ? "border-amber-200 bg-amber-100 text-amber-950" : "border-white/25 text-white/90 hover:bg-white/10" : hasRealUrgentLock ? "border-slate-300 text-slate-900" : isRouteActive(pathname, "/safety-screen") ? "border-[#0F766E] text-[#0F766E]" : "border-slate-200 text-slate-600 hover:bg-slate-50"}`}>
              {hasRealUrgentLock ? <AlertTriangle className="h-3.5 w-3.5 text-red-700" /> : <ShieldCheck className="h-3.5 w-3.5" />}
              <span>{hasRealUrgentLock ? locale.nav.urgentNotice : locale.nav.safetyGate}</span>
            </Link>
            <button type="button" role="switch" aria-checked={state.demoMode} aria-label="Toggle Quick Demo Mode" onClick={toggleDemoMode}
              title="Toggle Quick Demo Mode with isolated sample data"
              className={`inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border px-1.5 py-1.5 text-[10px] font-medium transition-colors sm:gap-1.5 sm:px-2 sm:text-[11px] ${isHome ? "border-white/25 bg-white/10 text-white hover:bg-white/20" : state.demoMode ? "border-blue-200 bg-blue-50 text-[#0F766E]" : "border-blue-200 bg-white/80 text-slate-500 hover:bg-blue-50"}`}>
              <span>{locale.nav.demo}</span>
              <span aria-hidden="true" className={`relative inline-flex h-3.5 w-6 items-center rounded-full transition-colors ${state.demoMode ? isHome ? "bg-cyan-200" : "bg-[#0F766E]" : isHome ? "bg-white/30" : "bg-slate-300"}`}>
                <span className={`inline-block h-2.5 w-2.5 rounded-full bg-white transition-transform ${state.demoMode ? "translate-x-3" : "translate-x-0.5"}`} />
              </span>
            </button>
            <button type="button" aria-label={mobileOpen ? "Close menu" : "Open navigation menu"} aria-expanded={mobileOpen} onClick={() => setMobileOpen((open) => !open)}
              className={`mobile-menu-toggle inline-flex items-center justify-center rounded-md p-1.5 xl:hidden ${isHome ? "text-white hover:bg-white/10" : "text-slate-600 hover:bg-blue-50"}`}>
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className={`mobile-nav-drawer space-y-3 border-t px-4 py-3 xl:hidden ${isHome ? "border-white/20 bg-[#0A56C2]/95" : "border-blue-200/70 bg-white"}`}>
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {primaryNav.map((item) => {
                const active = isRouteActive(pathname, item.href);
                return <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)} aria-current={active ? "page" : undefined}
                  className={`rounded-md px-3 py-2.5 text-sm font-medium ${isHome ? active ? "bg-white/15 text-white" : "text-white/85 hover:bg-white/10" : active ? "bg-blue-50 text-[#0F766E]" : "text-slate-600 hover:bg-blue-50"}`}>{item.label}</Link>;
              })}
              <Link href="/safety-screen" onClick={() => setMobileOpen(false)} className={`rounded-md px-3 py-2.5 text-sm font-medium ${isHome ? "text-white hover:bg-white/10" : "text-slate-900 hover:bg-blue-50"}`}>{locale.nav.safetyGate}</Link>
            </nav>
            <div className={`flex items-center gap-2 border-t pt-2 text-xs ${isHome ? "border-white/20 text-white/80" : "border-slate-200 text-slate-500"}`}><Globe className="h-3.5 w-3.5" /><span>{locale.nativeName}</span></div>
          </div>
        )}
      </header>

      {hydrated && state.demoMode && (
        <div role="region" aria-label="Quick Demo Mode navigation" className={`relative border-b ${isHome ? "border-white/20 bg-white/5 text-white" : "border-blue-200/70 bg-white/60"}`}>
          <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-2 sm:px-6">
            <div className={`shrink-0 text-[10px] leading-tight ${isHome ? "text-white/80" : "text-slate-500"}`}>
              <p className={`font-semibold ${isHome ? "text-white" : "text-slate-700"}`}>{locale.nav.quickDemoBadge}</p>
              <p className="mt-0.5 hidden sm:block">{locale.nav.isolatedSampleActive}</p>
            </div>
            <nav aria-label="Demo stages" className="flex min-w-0 flex-1 items-center gap-1.5 overflow-x-auto py-0.5">
              {demoJumpLinks.map((link, index) => {
                const active = isRouteActive(pathname, link.href);
                return <Link key={link.href} href={link.href} aria-current={active ? "step" : undefined}
                  className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${isHome ? active ? "border-white/50 bg-white/20 text-white" : "border-white/20 text-white/80 hover:bg-white/10" : active ? "border-[#0F766E] bg-white text-[#0F766E]" : "border-slate-200 bg-white text-slate-500 hover:border-slate-300 hover:text-slate-900"}`}>
                  <span className="text-[10px] tabular-nums opacity-70">{index + 1}</span>{link.label}
                </Link>;
              })}
            </nav>
            <button type="button" onClick={handleResetDemo} className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md p-1 text-[11px] ${isHome ? "text-white/80 hover:text-white" : "text-slate-500 hover:text-slate-900"}`} title={locale.nav.resetDemoData}>
              <RotateCcw className="h-3.5 w-3.5" /><span className="hidden lg:inline">{resetFeedback ? locale.nav.demoDataReset : locale.nav.resetDemoData}</span>
              <span className="sr-only lg:hidden">{resetFeedback ? locale.nav.demoDataReset : locale.nav.resetDemoData}</span>
            </button>
          </div>
        </div>
      )}

      {hasRealUrgentLock && (
        <div role="alert" className="relative border-b border-slate-300 bg-slate-50 text-slate-900">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 text-sm sm:px-6">
            <div className="flex items-start gap-2 font-medium"><AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" /><span>{locale.nav.urgentBannerText}{state.demoMode ? locale.nav.urgentBannerDemoNote : ""}</span></div>
            <Link href="/safety-screen" className="secondary-button text-xs">{locale.nav.viewWarningDetails}</Link>
          </div>
        </div>
      )}
      {hydrated && recoveredFromCorruption && <div className="relative border-b border-slate-200 bg-slate-50"><div className="mx-auto max-w-7xl px-4 py-2 text-xs text-slate-600 sm:px-6">Stored browser data could not be read cleanly and was safely restored to default settings.</div></div>}

      <main id="main-content" className={`kneura-main relative w-full flex-1 pb-20 md:pb-0 ${isHome ? "" : "mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:py-10"}`}>{children}</main>

      <footer className="mt-8 border-t border-blue-200/20 bg-[#0F172A] pb-20 text-slate-300 md:pb-0">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
          <div className="grid gap-8 md:grid-cols-2 md:gap-12">
            <div className="max-w-md space-y-3">
              <BrandMark compact light />
              <p className="text-xs leading-relaxed text-slate-300">KNEURA — Knee Neural Understanding &amp; Rehabilitation Assistant</p>
              <p className="text-sm leading-relaxed text-slate-400">{locale.dashboard.tagline}</p>
            </div>
            <nav aria-label="Footer navigation" className="grid grid-cols-2 content-start gap-x-6 gap-y-4 text-xs md:pt-1 lg:grid-cols-3">
              {primaryNav.filter((item) => item.href !== "/").map((item) => <Link key={item.href} href={item.href} className="w-fit rounded-sm leading-relaxed transition-colors hover:text-cyan-200 focus-visible:outline-cyan-200">{item.label}</Link>)}
            </nav>
          </div>
          <p className="mt-8 border-t border-white/10 pt-5 text-xs leading-relaxed text-slate-400">{locale.translationDisclaimer}</p>
        </div>
      </footer>

      {/* Thumb-friendly Sticky Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile quick navigation"
        data-testid="mobile-bottom-nav"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-5">
          {mobileBottomNav.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(pathname, item.href);
            const showAlert = "alert" in item && item.alert;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                aria-current={active ? "page" : undefined}
                className={`relative flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 py-2 text-[10px] font-medium transition-colors ${
                  active ? "text-[#0F766E]" : "text-slate-500 hover:text-slate-900"
                }`}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-[#0F766E]"
                  />
                )}
                <span className="relative">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {showAlert && (
                    <span
                      aria-label="Urgent safety notice active"
                      className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-red-600 ring-2 ring-white"
                    />
                  )}
                </span>
                <span className="truncate max-w-full leading-tight">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
