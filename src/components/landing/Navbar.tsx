"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, GraduationCap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  const NAV_LINKS = [
    { label: t.landing.navFeatures,    href: "#features" },
    { label: t.landing.navHowItWorks,  href: "#how-it-works" },
    { label: t.landing.navForTeachers, href: "#for-teachers" },
    { label: t.landing.navForStudents, href: "#for-students" },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary shadow-sm shadow-primary/30 group-hover:shadow-primary/50 transition-shadow">
            <GraduationCap className="size-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight">MarHub</span>
        </Link>

        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-2">
          <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
            {(["es", "en"] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => setLanguage(l)}
                className={cn(
                  "rounded-md px-2.5 py-1 text-xs font-medium uppercase transition-all",
                  language === l
                    ? "bg-primary text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {l}
              </button>
            ))}
          </div>
          <a href="#auth-section">
            <Button variant="ghost" size="sm">{t.landing.login}</Button>
          </a>
          <a href="#auth-section">
            <Button size="sm">{t.landing.getStarted}</Button>
          </a>
        </div>

        <button
          className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-md px-6 py-4 space-y-3 animate-fade-in">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-2 pt-2">
            <Globe className="size-4 text-muted-foreground" />
            <div className="flex items-center gap-1 rounded-lg border border-border bg-card p-1">
              {(["es", "en"] as Language[]).map((l) => (
                <button
                  key={l}
                  onClick={() => setLanguage(l)}
                  className={cn(
                    "rounded-md px-3 py-1 text-xs font-medium uppercase transition-all",
                    language === l ? "bg-primary text-white" : "text-muted-foreground"
                  )}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 pt-2 border-t border-border/40">
            <a href="#auth-section" onClick={() => setOpen(false)}>
              <Button variant="outline" className="w-full">{t.landing.login}</Button>
            </a>
            <a href="#auth-section" onClick={() => setOpen(false)}>
              <Button className="w-full">{t.landing.getStarted}</Button>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
