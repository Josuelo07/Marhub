"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { Sidebar } from "@/components/dashboard/Sidebar";
import { ProfileDropdown } from "@/components/dashboard/ProfileDropdown";
import { NotificationDropdown } from "@/components/dashboard/NotificationDropdown";
import { UserProvider, useUser } from "@/context/UserContext";
import { LanguageProvider, useLanguage } from "@/context/LanguageContext";
import { NotificationProvider } from "@/context/NotificationContext";
import { ThemeProvider } from "@/context/ThemeContext";

// ─── Auth guard wrapper ───────────────────────────────────────────────────────

function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, isLoading } = useUser();
  const { t } = useLanguage();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4">
          <div className="size-10 rounded-full border-2 border-border border-t-primary animate-spin" />
          <p className="text-sm text-muted-foreground">{t.common.loading}</p>
        </div>
      </div>
    );
  }

  if (!user) return null;
  return <>{children}</>;
}

// ─── Inner layout ─────────────────────────────────────────────────────────────

const COLLAPSED_KEY = "marhub_sidebar_collapsed";

function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const { t } = useLanguage();

  // Read collapsed preference on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(COLLAPSED_KEY);
      if (stored === "true") setCollapsed(true);
    } catch { /* ignore */ }
  }, []);

  function toggleCollapse() {
    setCollapsed((prev) => {
      const next = !prev;
      try { localStorage.setItem(COLLAPSED_KEY, String(next)); } catch { /* ignore */ }
      return next;
    });
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* ── Desktop sidebar ── */}
      <div className="hidden lg:flex lg:shrink-0 lg:flex-col">
        <Sidebar collapsed={collapsed} onToggleCollapse={toggleCollapse} />
      </div>

      {/* ── Mobile sidebar overlay ── */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-fade-in"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-64 animate-slide-left">
            <Sidebar collapsed={false} onToggleCollapse={() => {}} onClose={() => setMobileSidebarOpen(false)} />
          </div>
          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="absolute right-4 top-4 z-50 rounded-lg bg-card p-2 text-muted-foreground"
          >
            <X className="size-5" />
          </button>
        </div>
      )}

      {/* ── Main area ── */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <header className="flex h-16 shrink-0 items-center gap-4 border-b border-border bg-card px-4 lg:px-6">
          <button
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors"
            onClick={() => setMobileSidebarOpen(true)}
          >
            <Menu className="size-5" />
          </button>

          <div className="relative hidden sm:flex flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t.topbar.searchPlaceholder}
              className="h-9 w-full rounded-lg border border-border bg-background pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>

          <div className="ml-auto flex items-center gap-2">
            <NotificationDropdown />
            <ProfileDropdown />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

// ─── Export ───────────────────────────────────────────────────────────────────

import { DataProvider } from "@/context/DataContext";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <UserProvider>
      <LanguageProvider>
        <ThemeProvider>
          <DataProvider>
            <NotificationProvider>
              <AuthGuard>
                <DashboardShell>{children}</DashboardShell>
              </AuthGuard>
            </NotificationProvider>
          </DataProvider>
        </ThemeProvider>
      </LanguageProvider>
    </UserProvider>
  );
}
