"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, BookOpen, ClipboardList, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { useInView } from "@/lib/hooks/useInView";
import { cn } from "@/lib/utils";

export function Hero() {
  const { t } = useLanguage();

  // Mockup is hidden on load and revealed once it scrolls into view.
  const { ref: mockupRef, inView: mockupInView } = useInView<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: "0px 0px -5% 0px",
  });

  return (
    <section className="relative overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24">
      {/* Background gradient blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 size-[600px] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute -top-20 right-0 size-[400px] rounded-full bg-violet-500/8 blur-[100px]" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 size-[500px] rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Badge */}
        <div className="flex justify-center mb-6 animate-fade-in">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <Sparkles className="size-3 fill-primary" />
            {t.landing.heroBadge}
          </span>
        </div>

        {/* Headline */}
        <div className="mx-auto max-w-4xl text-center animate-fade-in delay-100">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-tight">
            {t.landing.heroTitle1}{" "}
            <span className="bg-gradient-to-r from-primary via-violet-400 to-blue-400 bg-clip-text text-transparent">
              {t.landing.heroTitle2}
            </span>
          </h1>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground lg:text-xl max-w-2xl mx-auto">
            {t.landing.heroSubtitle}
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in delay-200">
          <Link href="/login">
            <Button size="lg" className="gap-2 px-8 animate-pulse-glow">
              {t.landing.heroCtaPrimary}
              <ArrowRight className="size-4" />
            </Button>
          </Link>
          <a href="#how-it-works">
            <Button variant="outline" size="lg" className="px-8">
              {t.landing.heroCtaSecondary}
            </Button>
          </a>
        </div>

        {/* Social proof */}
        <p className="mt-8 text-center text-sm text-muted-foreground animate-fade-in delay-300">
          {t.landing.trustedBy(2400, 180)}
        </p>

        {/* Dashboard preview — progressive reveal on scroll */}
        <div
          ref={mockupRef}
          className={cn("reveal relative mt-16 lg:mt-20 mx-auto max-w-5xl", mockupInView && "is-visible")}
        >
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-transparent to-background" />
          <div className="overflow-hidden rounded-2xl border border-border/60 bg-card shadow-2xl shadow-black/40">
            {/* Browser chrome */}
            <div className="flex items-center gap-2 border-b border-border/60 bg-secondary/50 px-4 py-3">
              <div className="flex gap-1.5">
                <div className="size-3 rounded-full bg-destructive/60" />
                <div className="size-3 rounded-full bg-warning/60" />
                <div className="size-3 rounded-full bg-success/60" />
              </div>
              <div className="mx-auto flex items-center gap-2 rounded-md bg-background/50 px-3 py-1 text-xs text-muted-foreground">
                <div className="size-2.5 rounded-sm bg-primary/60" />
                app.marhub.edu/dashboard
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-5 sm:p-6 bg-background">
              {/* Welcome */}
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <div className="h-5 w-40 rounded-md bg-secondary" />
                  <div className="mt-2 h-3 w-56 rounded-md bg-secondary/60" />
                </div>
              </div>

              {/* Stats row */}
              <div className="grid grid-cols-3 gap-3 mb-5">
                {[
                  { Icon: BookOpen,      value: "6", label: "Clases",     color: "text-primary" },
                  { Icon: ClipboardList, value: "8", label: "Pendientes", color: "text-warning" },
                  { Icon: Clock,         value: "3", label: "Urgentes",   color: "text-destructive" },
                ].map((s, i) => (
                  <div key={i} className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-3">
                    <div className={`flex size-8 items-center justify-center rounded-lg bg-secondary ${s.color}`}>
                      <s.Icon className="size-4" />
                    </div>
                    <div>
                      <p className={`text-lg font-bold ${s.color}`}>{s.value}</p>
                      <p className="text-[10px] text-muted-foreground">{s.label}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Two-column */}
              <div className="grid grid-cols-2 gap-3">
                {/* Tasks */}
                <div className="rounded-xl border border-border bg-card overflow-hidden">
                  <div className="flex items-center justify-between border-b border-border px-3.5 py-2.5">
                    <div className="h-3 w-20 rounded bg-secondary" />
                    <div className="h-2.5 w-12 rounded bg-primary/40" />
                  </div>
                  <div className="divide-y divide-border">
                    {[
                      { urgent: true  },
                      { urgent: true  },
                      { urgent: false },
                      { urgent: false },
                    ].map((r, i) => (
                      <div key={i} className="flex items-center gap-2.5 px-3.5 py-2.5">
                        <div className={`flex size-7 items-center justify-center rounded-md shrink-0 ${r.urgent ? "bg-destructive/15" : "bg-secondary"}`}>
                          <div className={`size-3 rounded-full ${r.urgent ? "bg-destructive/70" : "bg-muted-foreground/60"}`} />
                        </div>
                        <div className="flex-1 space-y-1">
                          <div className="h-2.5 w-3/4 rounded bg-secondary" />
                          <div className="h-2 w-1/2 rounded bg-secondary/60" />
                        </div>
                        <div className={`h-4 w-10 rounded-md ${r.urgent ? "bg-destructive/20" : "bg-muted"}`} />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Calendar */}
                <div className="rounded-xl border border-border bg-card p-3.5">
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="h-3 w-20 rounded bg-secondary" />
                    <div className="flex gap-1">
                      <div className="size-4 rounded bg-secondary" />
                      <div className="size-4 rounded bg-secondary" />
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-0.5 mb-1">
                    {["L","M","X","J","V","S","D"].map((d, i) => (
                      <div key={i} className="text-center text-[9px] text-muted-foreground font-medium">{d}</div>
                    ))}
                  </div>
                  <div className="grid grid-cols-7 gap-0.5">
                    {Array.from({ length: 30 }, (_, i) => {
                      const hasUrgent = [3, 11].includes(i);
                      const hasNormal = [7, 18, 24].includes(i);
                      const isToday = i === 13;
                      return (
                        <div key={i} className={`aspect-square rounded flex flex-col items-center justify-center text-[9px] relative ${isToday ? "bg-primary/15 ring-1 ring-primary/40 text-primary font-bold" : "text-muted-foreground"}`}>
                          {i + 1}
                          {(hasUrgent || hasNormal) && (
                            <span className={`absolute bottom-0.5 size-1 rounded-full ${hasUrgent ? "bg-destructive" : "bg-primary/70"}`} />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
