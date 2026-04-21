"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Settings as SettingsIcon, LogOut, ChevronDown } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn, getInitials } from "@/lib/utils";

export function ProfileDropdown() {
  const { user, logout } = useUser();
  const { t } = useLanguage();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    if (open) document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, [open]);

  // Close on Escape
  useEffect(() => {
    function handle(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    if (open) document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [open]);

  function handleSignOut() {
    setOpen(false);
    logout();
    router.push("/");
  }

  if (!user) return null;

  const avatarColor = user.role === "teacher"
    ? "bg-violet-500/20 text-violet-400"
    : "bg-primary/15 text-primary";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "flex items-center gap-2 rounded-full p-0.5 pr-2 transition-colors",
          open ? "bg-secondary" : "hover:bg-secondary"
        )}
      >
        <div className={cn("flex size-8 items-center justify-center rounded-full text-xs font-semibold", avatarColor)}>
          {getInitials(user.name)}
        </div>
        <ChevronDown className={cn("size-3.5 text-muted-foreground transition-transform", open && "rotate-180")} />
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-64 rounded-xl border border-border bg-card shadow-xl shadow-black/40 overflow-hidden animate-fade-in">
          {/* Header: name + email */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
            <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold", avatarColor)}>
              {getInitials(user.name)}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-foreground">{user.name}</p>
              <p className="truncate text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>

          {/* Menu items */}
          <div className="p-1.5">
            <Link
              href="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
            >
              <User className="size-4 text-muted-foreground" />
              {t.profile.viewProfile}
            </Link>
            <Link
              href="/dashboard/settings"
              onClick={() => setOpen(false)}
              className="flex items-center gap-2.5 w-full rounded-md px-3 py-2 text-sm text-foreground hover:bg-secondary transition-colors"
            >
              <SettingsIcon className="size-4 text-muted-foreground" />
              {t.profile.settings}
            </Link>
          </div>

          {/* Sign out */}
          <div className="border-t border-border p-1.5">
            <button
              onClick={handleSignOut}
              className="flex items-center gap-2.5 w-full rounded-md px-3 py-2 text-sm text-destructive hover:bg-destructive/10 transition-colors"
            >
              <LogOut className="size-4" />
              {t.profile.signOut}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
