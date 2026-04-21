"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  message: string;
  read: boolean;
  createdAt: string;   // ISO string
  type: "assignment" | "submission" | "grade" | "info";
}

interface NotificationContextValue {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (message: string, type?: Notification["type"]) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  clearAll: () => void;
}

const STORAGE_KEY = "marhub_notifications";

const NotificationContext = createContext<NotificationContextValue | null>(null);

// ─── Provider ─────────────────────────────────────────────────────────────────

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from sessionStorage
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        setNotifications(JSON.parse(raw));
      } else {
        // Seed with welcome notifications
        const seed: Notification[] = [
          {
            id: "n-welcome-1",
            message: "¡Bienvenido a MarHub! Explora tus clases y tareas.",
            read: false,
            createdAt: new Date().toISOString(),
            type: "info",
          },
          {
            id: "n-welcome-2",
            message: "Nueva tarea: Responsive Landing Page — vence el 20 de abril.",
            read: false,
            createdAt: new Date(Date.now() - 3600000).toISOString(),
            type: "assignment",
          },
          {
            id: "n-welcome-3",
            message: "Nueva tarea: Linked List Implementation — vence el 22 de abril.",
            read: false,
            createdAt: new Date(Date.now() - 7200000).toISOString(),
            type: "assignment",
          },
        ];
        setNotifications(seed);
      }
    } catch {
      setNotifications([]);
    }
    setLoaded(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!loaded) return;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch { /* ignore */ }
  }, [notifications, loaded]);

  const addNotification = useCallback((message: string, type: Notification["type"] = "info") => {
    const n: Notification = {
      id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      message,
      read: false,
      createdAt: new Date().toISOString(),
      type,
    };
    setNotifications((prev) => [n, ...prev]);
  }, []);

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
  }, []);

  const unreadCount = notifications.filter((n) => !n.read).length;

  if (!loaded) return null;

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      addNotification,
      markAsRead,
      markAllAsRead,
      clearAll,
    }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotifications must be used inside <NotificationProvider>");
  return ctx;
}
