"use client";

import { useState } from "react";
import { Plus, Check, Trash2, Circle, Calendar, Flag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { useLanguage } from "@/context/LanguageContext";
import { cn, formatDate } from "@/lib/utils";

// ─── Types ────────────────────────────────────────────────────────────────────

type Priority = "low" | "medium" | "high";

interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: Priority;
  completed: boolean;
}

const PRIORITY_COLOR: Record<Priority, string> = {
  low:    "bg-muted text-muted-foreground",
  medium: "bg-warning/15 text-warning",
  high:   "bg-destructive/15 text-destructive",
};

const INITIAL_TASKS: Task[] = [
  { id: "t1", title: "Preparar examen de matemáticas",       dueDate: "2026-04-22", priority: "high",   completed: false },
  { id: "t2", title: "Repasar notas de CSS Grid",            dueDate: "2026-04-20", priority: "medium", completed: false },
  { id: "t3", title: "Leer capítulo 4 del libro de diseño",  dueDate: "2026-04-25", priority: "low",    completed: false },
  { id: "t4", title: "Terminar proyecto de portfolio",       dueDate: "2026-04-30", priority: "high",   completed: false },
  { id: "t5", title: "Organizar archivos del semestre",      dueDate: "2026-04-18", priority: "low",    completed: true },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

const TABS = ["all", "pending", "completed"] as const;
type Tab = (typeof TABS)[number];

export default function OrganizationPage() {
  const { t, language } = useLanguage();
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [tab, setTab] = useState<Tab>("pending");

  // Add-task form state
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newDate, setNewDate] = useState("");
  const [newPriority, setNewPriority] = useState<Priority>("medium");

  function toggle(id: string) {
    setTasks((prev) => prev.map((x) => (x.id === id ? { ...x, completed: !x.completed } : x)));
  }

  function remove(id: string) {
    setTasks((prev) => prev.filter((x) => x.id !== id));
  }

  function addTask() {
    if (!newTitle.trim()) return;
    const newTask: Task = {
      id: `t-${Date.now()}`,
      title: newTitle,
      dueDate: newDate || new Date().toISOString().split("T")[0],
      priority: newPriority,
      completed: false,
    };
    setTasks((prev) => [newTask, ...prev]);
    setNewTitle("");
    setNewDate("");
    setNewPriority("medium");
    setAdding(false);
  }

  const filtered = tasks.filter((x) =>
    tab === "all" ? true : tab === "pending" ? !x.completed : x.completed
  );

  const tabLabels: Record<Tab, { es: string; en: string }> = {
    all:       { es: "Todas",       en: "All" },
    pending:   { es: "Pendientes",  en: "Pending" },
    completed: { es: "Completadas", en: "Completed" },
  };

  const priorityLabels: Record<Priority, { es: string; en: string }> = {
    low:    { es: "Baja",    en: "Low" },
    medium: { es: "Media",   en: "Medium" },
    high:   { es: "Alta",    en: "High" },
  };

  const title    = language === "es" ? "Organización"     : "Organization";
  const subtitle = language === "es" ? "Administra tus tareas personales de estudio" : "Manage your personal study tasks";
  const addLabel = language === "es" ? "Nueva tarea"      : "New task";
  const empty    = language === "es" ? "Sin tareas aún"   : "No tasks yet";
  const titlePh  = language === "es" ? "¿Qué hay que hacer?" : "What needs to be done?";
  const priorityLabel = language === "es" ? "Prioridad" : "Priority";

  return (
    <div className="space-y-6 animate-fade-in">
      {/* ── Header ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        <Button onClick={() => setAdding(!adding)} className="gap-2">
          <Plus className="size-4" />
          {addLabel}
        </Button>
      </div>

      {/* ── Add-task form (inline) ── */}
      {adding && (
        <div className="rounded-xl border border-border bg-card p-5 space-y-4 animate-fade-in">
          <input
            type="text"
            placeholder={titlePh}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && addTask()}
            autoFocus
            className="h-10 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="flex-1">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                {language === "es" ? "Fecha límite" : "Due date"}
              </label>
              <input
                type="date"
                value={newDate}
                onChange={(e) => setNewDate(e.target.value)}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex-1">
              <label className="text-xs font-medium text-muted-foreground mb-1 block">
                {priorityLabel}
              </label>
              <div className="flex gap-1.5">
                {(["low", "medium", "high"] as Priority[]).map((p) => (
                  <button
                    key={p}
                    onClick={() => setNewPriority(p)}
                    className={cn(
                      "flex-1 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all capitalize",
                      newPriority === p
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border text-muted-foreground hover:border-border/80"
                    )}
                  >
                    {priorityLabels[p][language]}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" size="sm" onClick={() => setAdding(false)}>
              {t.common.cancel}
            </Button>
            <Button size="sm" onClick={addTask} disabled={!newTitle.trim()}>
              {t.common.create}
            </Button>
          </div>
        </div>
      )}

      {/* ── Tabs ── */}
      <div className="flex gap-1 rounded-lg border border-border bg-card p-1 w-fit">
        {TABS.map((x) => (
          <button
            key={x}
            onClick={() => setTab(x)}
            className={cn(
              "rounded-md px-4 py-1.5 text-xs font-medium transition-all",
              tab === x
                ? "bg-primary text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground hover:bg-secondary"
            )}
          >
            {tabLabels[x][language]}
          </button>
        ))}
      </div>

      {/* ── Task list ── */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20">
          <Circle className="mb-3 size-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">{empty}</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((task) => (
            <div
              key={task.id}
              className={cn(
                "group flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-all",
                task.completed && "opacity-60"
              )}
            >
              {/* Checkbox */}
              <button
                onClick={() => toggle(task.id)}
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-md border-2 transition-all",
                  task.completed
                    ? "border-success bg-success"
                    : "border-muted-foreground/40 hover:border-primary"
                )}
              >
                {task.completed && <Check className="size-3 text-white" strokeWidth={3} />}
              </button>

              {/* Info */}
              <div className="min-w-0 flex-1">
                <p className={cn(
                  "text-sm font-medium text-foreground",
                  task.completed && "line-through text-muted-foreground"
                )}>
                  {task.title}
                </p>
                <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="size-3" />
                    {formatDate(task.dueDate)}
                  </span>
                  <Badge className={cn("text-[10px] gap-1 border-transparent", PRIORITY_COLOR[task.priority])} variant="secondary">
                    <Flag className="size-2.5" />
                    {priorityLabels[task.priority][language]}
                  </Badge>
                </div>
              </div>

              {/* Delete */}
              <button
                onClick={() => remove(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-all"
                title={t.common.delete}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
