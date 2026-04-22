"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, GraduationCap, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { useScrolled } from "@/lib/hooks/useScrolled";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();
  const scrolled = useScrolled(24);

  const NAV_LINKS = [
    { label: t.landing.navFeatures,    href: "#features" },
    { label: t.landing.navHowItWorks,  href: "#how-it-works" },
    { label: t.landing.navForTeachers, href: "#for-teachers" },
    { label: t.landing.navForStudents, href: "#for-students" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/60 bg-background/80 backdrop-blur-md shadow-sm shadow-black/20"
          : "border-b border-transparent bg-background/0"
      )}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary shadow-sm shadow-primary/30 group-hover:shadow-primary/50 transition-shadow">
            <GraduationCap className="size-4 text-white" />
          </div>
          <span className="text-lg font-semibold tracking-tight">MarHub</span>
        </Link>

        {/* Nav links: ocultos al inicio, aparecen al hacer scroll */}
        <div
          className={cn(
            "hidden lg:flex items-center gap-8 transition-all duration-300 ease-out",
            scrolled
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          )}
          aria-hidden={!scrolled}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              tabIndex={scrolled ? 0 : -1}
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Auth cluster: sólo cuando hay scroll */}
        <div
          className={cn(
            "hidden lg:flex items-center gap-2 transition-all duration-300 ease-out",
            scrolled
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          )}
          aria-hidden={!scrolled}
        >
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
                tabIndex={scrolled ? 0 : -1}
              >
                {l}
              </button>
            ))}
          </div>
          <Link href="/login" tabIndex={scrolled ? 0 : -1}>
            <Button variant="ghost" size="sm">
              {t.landing.login}
            </Button>
          </Link>
          <Link href="/login" tabIndex={scrolled ? 0 : -1}>
            <Button size="sm">{t.landing.getStarted}</Button>
          </Link>
        </div>

        {/* Mobile trigger */}
        <button
          className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-md px-6 py-4 space-y-3 animate-fade-in">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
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
            <Link href="/login" onClick={() => setOpen(false)}>
              <Button variant="outline" className="w-full">
                {t.landing.login}
              </Button>
            </Link>
            <Link href="/login" onClick={() => setOpen(false)}>
              <Button className="w-full">{t.landing.getStarted}</Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
