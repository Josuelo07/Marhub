"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, BookOpen, ClipboardList, Settings,
  MessageSquare, GraduationCap, FolderKanban, Users,
  ChevronLeft, ChevronRight, Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";

// ─── Nav items ────────────────────────────────────────────────────────────────

interface NavKey {
  key: "inicio" | "classes" | "assignments" | "chat" | "organization" | "students" | "settings";
  href: string;
  icon: React.ElementType;
}

const STUDENT_NAV: NavKey[] = [
  { key: "inicio",       href: "/dashboard",              icon: LayoutDashboard },
  { key: "classes",      href: "/dashboard/classes",      icon: BookOpen },
  { key: "assignments",  href: "/dashboard/assignments",  icon: ClipboardList },
  { key: "chat",         href: "/dashboard/chat",         icon: MessageSquare },
  { key: "organization", href: "/dashboard/organization", icon: FolderKanban },
];

const TEACHER_NAV: NavKey[] = [
  { key: "inicio",       href: "/dashboard",              icon: LayoutDashboard },
  { key: "classes",      href: "/dashboard/classes",      icon: BookOpen },
  { key: "assignments",  href: "/dashboard/assignments",  icon: ClipboardList },
  { key: "students",     href: "/dashboard/students",     icon: Users },
  { key: "chat",         href: "/dashboard/chat",         icon: MessageSquare },
  { key: "organization", href: "/dashboard/organization", icon: FolderKanban },
];

const BOTTOM_NAV: NavKey[] = [
  { key: "settings", href: "/dashboard/settings", icon: Settings },
];

// ─── Component ────────────────────────────────────────────────────────────────

interface SidebarProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
  onClose?: () => void;
}

export function Sidebar({ collapsed, onToggleCollapse, onClose }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useUser();
  const { t } = useLanguage();

  const navItems = user?.role === "teacher" ? TEACHER_NAV : STUDENT_NAV;

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard";
    return pathname.startsWith(href);
  }

  function NavLink({ item }: { item: NavKey }) {
    const active = isActive(item.href);
    const Icon = item.icon;
    return (
      <Link
        href={item.href}
        onClick={onClose}
        title={collapsed ? t.sidebar[item.key] : undefined}
        className={cn(
          "relative flex items-center rounded-lg text-sm font-medium transition-all duration-150 group",
          collapsed ? "justify-center px-0 py-2.5 size-10 mx-auto" : "gap-3 px-3 py-2.5",
          active
            ? "bg-primary/10 text-primary"
            : "text-muted-foreground hover:bg-secondary hover:text-foreground"
        )}
      >
        {active && !collapsed && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-0.5 rounded-r bg-primary" />
        )}
        {active && collapsed && (
          <span className="absolute left-0 top-1/2 -translate-y-1/2 h-4 w-0.5 rounded-r bg-primary" />
        )}
        <Icon className={cn("size-4 shrink-0", active ? "text-primary" : "")} />
        {!collapsed && <span>{t.sidebar[item.key]}</span>}
      </Link>
    );
  }

  return (
    <div className={cn(
      "flex h-full flex-col bg-card border-r border-border transition-[width] duration-200",
      collapsed ? "w-16" : "w-64"
    )}>
      {/* ── Logo ── */}
      <div className={cn(
        "flex h-16 items-center border-b border-border",
        collapsed ? "justify-center px-0" : "gap-2.5 px-5"
      )}>
        <div className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary shadow-sm shadow-primary/30">
          <GraduationCap className="size-4 text-white" />
        </div>
        {!collapsed && (
          <span className="text-lg font-semibold tracking-tight">MarHub</span>
        )}
      </div>

      {/* ── Teacher quick-create ── */}
      {user?.role === "teacher" && !collapsed && (
        <div className="px-4 py-3 border-b border-border">
          <Button size="sm" className="w-full gap-1.5">
            <Plus className="size-3.5" />
            {t.sidebar.createClass}
          </Button>
        </div>
      )}
      {user?.role === "teacher" && collapsed && (
        <div className="py-3 border-b border-border flex justify-center">
          <Button size="icon-sm" title={t.sidebar.createClass}>
            <Plus className="size-4" />
          </Button>
        </div>
      )}

      {/* ── Main nav ── */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-0.5">
        {!collapsed && (
          <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            {user?.role === "teacher" ? t.sidebar.manage : t.sidebar.learn}
          </p>
        )}
        {navItems.map((item) => <NavLink key={item.key} item={item} />)}

        <div className="mt-4 pt-4 border-t border-border space-y-0.5">
          {!collapsed && (
            <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              {t.sidebar.account}
            </p>
          )}
          {BOTTOM_NAV.map((item) => <NavLink key={item.key} item={item} />)}
        </div>
      </nav>

      {/* ── Collapse toggle (desktop only) ── */}
      <div className={cn("hidden lg:flex border-t border-border", collapsed ? "justify-center p-2" : "p-3")}>
        <button
          onClick={onToggleCollapse}
          title={collapsed ? t.sidebar.expand : t.sidebar.collapse}
          className={cn(
            "flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all",
            collapsed ? "size-10" : "w-full h-9 gap-2 text-xs"
          )}
        >
          {collapsed ? <ChevronRight className="size-4" /> : (
            <>
              <ChevronLeft className="size-4" />
              <span>{t.sidebar.collapse}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
