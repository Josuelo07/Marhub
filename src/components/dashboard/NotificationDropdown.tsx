"use client";

import { useEffect, useRef, useState } from "react";
import { Bell, Check, CheckCheck, Trash2, ClipboardList, Send, Star, Info } from "lucide-react";
import { useNotifications, type Notification } from "@/context/NotificationContext";
import { useLanguage } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

const TYPE_ICON: Record<Notification["type"], React.ElementType> = {
  assignment: ClipboardList,
  submission: Send,
  grade:      Star,
  info:       Info,
};

const TYPE_COLOR: Record<Notification["type"], string> = {
  assignment: "bg-primary/10 text-primary",
  submission: "bg-success/10 text-success",
  grade:      "bg-warning/10 text-warning",
  info:       "bg-blue-500/10 text-blue-400",
};

function timeAgo(iso: string, lang: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return lang === "es" ? "ahora" : "just now";
  if (mins < 60) return `${mins}m`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}

export function NotificationDropdown() {
  const { notifications, unreadCount, markAsRead, markAllAsRead, clearAll } = useNotifications();
  const { language } = useLanguage();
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
    function handle(e: KeyboardEvent) { if (e.key === "Escape") setOpen(false); }
    if (open) document.addEventListener("keydown", handle);
    return () => document.removeEventListener("keydown", handle);
  }, [open]);

  const title      = language === "es" ? "Notificaciones"     : "Notifications";
  const markAllBtn = language === "es" ? "Marcar todas leídas" : "Mark all read";
  const clearBtn   = language === "es" ? "Limpiar"             : "Clear";
  const emptyMsg   = language === "es" ? "Sin notificaciones"  : "No notifications";

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className={cn(
          "relative p-2 text-muted-foreground hover:text-foreground rounded-lg hover:bg-secondary transition-colors",
          open && "bg-secondary text-foreground"
        )}
      >
        <Bell className="size-5" />
        {unreadCount > 0 && (
          <span className="absolute right-1 top-1 flex size-4 items-center justify-center rounded-full bg-destructive text-[9px] font-bold text-white">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-[calc(100%+8px)] z-50 w-80 sm:w-96 rounded-xl border border-border bg-card shadow-xl shadow-black/40 overflow-hidden animate-fade-in">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <h3 className="text-sm font-semibold text-foreground">{title}</h3>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-primary hover:bg-primary/10 transition-colors"
                >
                  <CheckCheck className="size-3" /> {markAllBtn}
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={() => { clearAll(); setOpen(false); }}
                  className="flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-medium text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                >
                  <Trash2 className="size-3" /> {clearBtn}
                </button>
              )}
            </div>
          </div>

          {/* List */}
          <div className="max-h-80 overflow-y-auto">
            {notifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-10 text-muted-foreground">
                <Bell className="mb-2 size-8 opacity-30" />
                <p className="text-sm">{emptyMsg}</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {notifications.slice(0, 20).map((n) => {
                  const Icon = TYPE_ICON[n.type];
                  return (
                    <button
                      key={n.id}
                      onClick={() => { if (!n.read) markAsRead(n.id); }}
                      className={cn(
                        "flex w-full items-start gap-3 px-4 py-3 text-left transition-colors",
                        n.read
                          ? "hover:bg-secondary/50"
                          : "bg-primary/5 hover:bg-primary/10"
                      )}
                    >
                      <div className={cn("mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg", TYPE_COLOR[n.type])}>
                        <Icon className="size-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className={cn("text-sm leading-snug", n.read ? "text-muted-foreground" : "text-foreground font-medium")}>
                          {n.message}
                        </p>
                        <p className="mt-0.5 text-[10px] text-muted-foreground">
                          {timeAgo(n.createdAt, language)}
                        </p>
                      </div>
                      {!n.read && (
                        <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
