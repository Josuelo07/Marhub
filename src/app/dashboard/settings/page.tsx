"use client";

import { useState } from "react";
import { User, Bell, Palette, Shield, GraduationCap, Save, Globe, Check } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage, type Language } from "@/context/LanguageContext";
import { useTheme, type Theme } from "@/context/ThemeContext";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/primitives";
import { cn, getInitials } from "@/lib/utils";

type SectionId = "profile" | "notifications" | "appearance" | "language" | "security";

// ─── Profile ──────────────────────────────────────────────────────────────────

function ProfileSection() {
  const { user } = useUser();
  const { t } = useLanguage();
  const [saved, setSaved] = useState(false);
  const nameParts = user?.name?.split(" ") ?? ["", ""];

  async function handleSave() {
    await new Promise((r) => setTimeout(r, 400));
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-foreground">{t.settings.profileTitle}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{t.settings.profileSubtitle}</p>
      </div>

      <div className="flex items-center gap-4">
        <div className={cn(
          "flex size-16 items-center justify-center rounded-full text-xl font-bold",
          user?.role === "teacher" ? "bg-violet-500/20 text-violet-400" : "bg-primary/15 text-primary"
        )}>
          {getInitials(user?.name ?? "U")}
        </div>
        <div>
          <Button variant="secondary" size="sm">{t.settings.changeAvatar}</Button>
          <p className="text-xs text-muted-foreground mt-1">{t.settings.avatarHint}</p>
        </div>
      </div>

      <div className={cn(
        "inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium",
        user?.role === "teacher"
          ? "border-violet-500/30 bg-violet-500/10 text-violet-400"
          : "border-primary/30 bg-primary/10 text-primary"
      )}>
        <GraduationCap className="size-4" />
        {t.common.role}: <span className="capitalize">{user?.role === "teacher" ? t.common.teacher : t.common.student}</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">{t.settings.firstName}</label>
          <input type="text" defaultValue={nameParts[0]} className="h-9 w-full rounded-lg border border-border bg-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-foreground">{t.settings.lastName}</label>
          <input type="text" defaultValue={nameParts.slice(1).join(" ")} className="h-9 w-full rounded-lg border border-border bg-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-sm font-medium text-foreground">{t.settings.email}</label>
          <input type="email" defaultValue={user?.email} className="h-9 w-full rounded-lg border border-border bg-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <label className="text-sm font-medium text-foreground">
            {t.settings.bio} <span className="text-muted-foreground font-normal">{t.settings.bioOptional}</span>
          </label>
          <textarea rows={3} placeholder={t.settings.bioPlaceholder} className="w-full rounded-lg border border-border bg-input px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
        </div>
      </div>

      <Button onClick={handleSave} className="gap-2">
        <Save className="size-4" />
        {saved ? t.settings.saved : t.settings.saveChanges}
      </Button>
    </div>
  );
}

// ─── Notifications ────────────────────────────────────────────────────────────

function NotificationsSection() {
  const { t } = useLanguage();
  const [prefs, setPrefs] = useState({ email: true, push: true, deadlines: true, grades: false });
  const toggle = (k: keyof typeof prefs) => setPrefs((p) => ({ ...p, [k]: !p[k] }));

  const items = [
    { key: "email"     as const, label: t.settings.emailNotif,    sub: t.settings.emailNotifSub },
    { key: "push"      as const, label: t.settings.pushNotif,     sub: t.settings.pushNotifSub },
    { key: "deadlines" as const, label: t.settings.deadlineNotif, sub: t.settings.deadlineNotifSub },
    { key: "grades"    as const, label: t.settings.gradeNotif,    sub: t.settings.gradeNotifSub },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-foreground">{t.settings.notificationsTitle}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{t.settings.notificationsSubtitle}</p>
      </div>
      <div className="space-y-3">
        {items.map((item) => (
          <div key={item.key} className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
            <div>
              <p className="text-sm font-medium text-foreground">{item.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{item.sub}</p>
            </div>
            <Switch checked={prefs[item.key]} onCheckedChange={() => toggle(item.key)} />
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Appearance ───────────────────────────────────────────────────────────────

function AppearanceSection() {
  const { t } = useLanguage();
  const { theme, setTheme } = useTheme();

  const options: { value: Theme; label: string; preview: string }[] = [
    { value: "dark",  label: t.settings.themeDark,  preview: "bg-slate-900" },
    { value: "light", label: t.settings.themeLight, preview: "bg-slate-100" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-foreground">{t.settings.appearanceTitle}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{t.settings.appearanceSubtitle}</p>
      </div>
      <div>
        <p className="text-sm font-medium text-foreground mb-3">{t.settings.theme}</p>
        <div className="flex gap-3">
          {options.map((x) => (
            <button
              key={x.value}
              onClick={() => setTheme(x.value)}
              className={cn(
                "flex flex-col items-center gap-2 rounded-xl border p-4 transition-all",
                theme === x.value ? "border-primary bg-primary/10" : "border-border hover:border-border/80"
              )}
            >
              <div className={cn("size-16 rounded-lg border border-border/50", x.preview)} />
              <span className={cn("text-xs font-medium", theme === x.value ? "text-primary" : "text-muted-foreground")}>
                {x.label}
              </span>
              {theme === x.value && (
                <Check className="size-3.5 text-primary" strokeWidth={3} />
              )}
            </button>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">{t.settings.appearanceNote}</p>
      </div>
    </div>
  );
}

// ─── Language ─────────────────────────────────────────────────────────────────

function LanguageSection() {
  const { language, setLanguage, t } = useLanguage();

  const OPTIONS: { value: Language; label: string; sub: string; flag: string }[] = [
    { value: "es", label: t.common.spanish, sub: "Español (predeterminado)", flag: "🇪🇸" },
    { value: "en", label: t.common.english, sub: "English",                  flag: "🇬🇧" },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-foreground">{t.settings.languageTitle}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{t.settings.languageSubtitle}</p>
      </div>
      <div className="space-y-2">
        {OPTIONS.map((o) => (
          <button
            key={o.value}
            onClick={() => setLanguage(o.value)}
            className={cn(
              "flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-all",
              language === o.value ? "border-primary bg-primary/5" : "border-border bg-card hover:border-border/80"
            )}
          >
            <span className="text-2xl">{o.flag}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground">{o.label}</p>
              <p className="text-xs text-muted-foreground">{o.sub}</p>
            </div>
            {language === o.value && (
              <div className="flex size-6 items-center justify-center rounded-full bg-primary">
                <Check className="size-3.5 text-white" strokeWidth={3} />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Security ─────────────────────────────────────────────────────────────────

function SecuritySection() {
  const { t } = useLanguage();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-base font-semibold text-foreground">{t.settings.securityTitle}</h2>
        <p className="text-sm text-muted-foreground mt-0.5">{t.settings.securitySubtitle}</p>
      </div>
      <div className="space-y-4">
        {[
          { id: "current", label: t.settings.currentPassword, ph: t.settings.currentPasswordPh },
          { id: "new",     label: t.settings.newPassword,     ph: t.settings.newPasswordPh },
          { id: "confirm", label: t.settings.confirmPassword, ph: t.settings.confirmPasswordPh },
        ].map((f) => (
          <div key={f.id} className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{f.label}</label>
            <input type="password" placeholder={f.ph} className="h-9 w-full rounded-lg border border-border bg-input px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>
        ))}
        <Button className="gap-2">
          <Shield className="size-4" />
          {t.settings.updatePassword}
        </Button>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SettingsPage() {
  const { t } = useLanguage();
  const [active, setActive] = useState<SectionId>("profile");

  const SECTIONS: { id: SectionId; label: string; icon: React.ElementType }[] = [
    { id: "profile",       label: t.settings.profileTab,       icon: User },
    { id: "notifications", label: t.settings.notificationsTab, icon: Bell },
    { id: "appearance",    label: t.settings.appearanceTab,    icon: Palette },
    { id: "language",      label: t.settings.languageTab,      icon: Globe },
    { id: "security",      label: t.settings.securityTab,      icon: Shield },
  ];

  const CONTENT: Record<SectionId, React.ReactNode> = {
    profile:       <ProfileSection />,
    notifications: <NotificationsSection />,
    appearance:    <AppearanceSection />,
    language:      <LanguageSection />,
    security:      <SecuritySection />,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-foreground">{t.settings.title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{t.settings.subtitle}</p>
      </div>

      <div className="flex flex-col gap-6 lg:flex-row">
        <aside className="w-full lg:w-52 shrink-0">
          <nav className="flex flex-row gap-1 lg:flex-col overflow-x-auto pb-1 lg:pb-0">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => setActive(s.id)}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-all whitespace-nowrap",
                  active === s.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                )}
              >
                <s.icon className="size-4 shrink-0" />
                {s.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1 rounded-xl border border-border bg-card p-6 min-h-64">
          {CONTENT[active]}
        </div>
      </div>
    </div>
  );
}
