import React, { useState } from "react";
import Header from "@/components/ui/hero-01-utils/header";
import { getSiteNavigation } from "@/lib/navigation";
import { ShaderMetal } from "@/components/ui/shader-metal";
import { LiquidGlassTabBar } from "@/components/ui/liquid-glass-tab-bar";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, History, Radio } from "lucide-react";

export interface FutureEventsPageProps {
  onBackToHome?: () => void;
  onJoinClick?: () => void;
}

const CURRENT_YEAR = new Date().getFullYear();

const EVENT_SECTIONS = [
  {
    id: "past",
    label: "Past Events",
    badge: "ARCHIVE",
    title: "Past Events",
    subtitle: "Previous BUILDCULT hackathons, meetups, and community sprints.",
    statusText: "To Be Announced Soon",
    description:
      "We are curating our complete archive of past hackathons, builder jams, and showcase highlights. Details will be announced soon.",
    icon: History,
    accentClass: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  },
  {
    id: "future",
    label: "Future Events",
    badge: "UPCOMING",
    title: "Future Events",
    subtitle: "Upcoming flagship hackathons, tech sessions, and community meets.",
    statusText: "To Be Announced Soon",
    description:
      "Our upcoming season schedule, hackathon dates, and speaker lineups are being finalized. Stay tuned — announcements dropping soon.",
    icon: Calendar,
    accentClass: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  },
  {
    id: "ongoing",
    label: "Ongoing",
    badge: "LIVE NOW",
    title: "Ongoing Events",
    subtitle: "Active sprints, live challenges, and current community builds.",
    statusText: "To Be Announced Soon",
    description:
      "Live sprint tracks and ongoing community challenges will appear here as soon as the next wave kicks off. To be announced soon.",
    icon: Radio,
    accentClass: "text-amber-400 bg-amber-500/10 border-amber-500/20",
  },
] as const;

export function FutureEventsPage({ onBackToHome, onJoinClick }: FutureEventsPageProps) {
  // 0 = Past, 1 = Future, 2 = Ongoing
  const [activeTab, setActiveTab] = useState<number | null>(null);

  const navigationData = getSiteNavigation("events", {
    onHome: onBackToHome,
    onJoin: onJoinClick,
  });

  const currentSection = activeTab !== null ? EVENT_SECTIONS[activeTab] : null;
  const ActiveIcon = currentSection?.icon;

  return (
    <div className="relative min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden selection:bg-primary/20">
      {/* Liquid ShaderMetal Canvas Background */}
      <div className="fixed inset-0 z-0 pointer-events-none opacity-40 dark:opacity-65 transition-opacity duration-700">
        <ShaderMetal
          metal="chrome"
          color="#f37c7c"
          ribbons={4}
          speed={0.28}
          iridescence={0.4}
          interactive={true}
          theme="auto"
        />
      </div>

      {/* Subtle radial lighting vignette */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_0%,hsl(var(--background)/0.7)_80%)]"
      />

      {/* Main Content Layer */}
      <div className="relative z-10 flex flex-col flex-1">
        {/* Navigation Bar */}
        <Header
          navigationData={navigationData}
          onCollaborateClick={
            onJoinClick ||
            (() => {
              window.location.hash = "#join-us";
            })
          }
        />

        {/* Top Back Home & Breadcrumb */}
        <div className="container mx-auto px-4 pt-6 max-w-6xl flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={onBackToHome}
            className="gap-2 glass-badge cursor-pointer rounded-full hover:border-white/40 h-9 px-4 text-xs font-semibold"
          >
            <ArrowLeft className="h-4 w-4" />
            <span className="glass-heading">Back to Home</span>
          </Button>

          <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono text-xs glass-badge">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SEASON 2026/2027</span>
          </div>
        </div>

        {/* Center Hero + Large Liquid Glass Tab Bar */}
        <main className="container mx-auto px-4 flex-1 flex flex-col items-center justify-center py-8 max-w-6xl gap-8">
          <div className="text-center space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold glass-badge">
              <Calendar className="h-3.5 w-3.5 text-primary" />
              <span>BUILDCULT EVENTS</span>
            </div>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight leading-tight">
              <span className="glass-heading">EXPLORE </span>
              <span className="font-serif italic font-normal glass-accent">EVENTS</span>
            </h1>
            <p className="text-sm sm:text-base glass-subtext max-w-lg mx-auto">
              Select Past, Future, or Ongoing below to view event updates.
            </p>
          </div>

          {/* Big Centered Liquid Glass 3-Tab Switcher */}
          <div className="w-full">
            <LiquidGlassTabBar
              labels={["Past", "Future", "Ongoing"]}
              defaultIndex={1}
              onChange={(idx) => setActiveTab(idx)}
            />
          </div>

          {/* Opened Section Panel (shows after clicking a tab) */}
          {currentSection && ActiveIcon && (
            <section className="w-full max-w-3xl rounded-3xl glass-panel border border-border/60 p-7 sm:p-10 shadow-2xl animate-in fade-in slide-in-from-bottom-3 duration-300 text-center space-y-5">
              <div className="flex flex-col items-center gap-3">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${currentSection.accentClass}`}
                >
                  <ActiveIcon className="h-6 w-6" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest px-3 py-0.5 rounded-full glass-badge text-muted-foreground">
                  {currentSection.badge}
                </span>
                <h2 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight glass-heading">
                  {currentSection.title}
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-md">
                  {currentSection.subtitle}
                </p>
              </div>

              <div className="rounded-2xl bg-muted/40 border border-border/50 px-6 py-8 space-y-3">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/25 font-mono text-xs font-semibold">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{currentSection.statusText}</span>
                </div>
                <p className="text-xs sm:text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
                  {currentSection.description}
                </p>
              </div>
            </section>
          )}
        </main>

        {/* Footer */}
        <footer className="py-8 text-center text-xs font-mono text-muted-foreground border-t border-border/30">
          <p>&copy; {CURRENT_YEAR} BUILDCULT · Liquid Metal Architecture</p>
        </footer>
      </div>
    </div>
  );
}

export default FutureEventsPage;
