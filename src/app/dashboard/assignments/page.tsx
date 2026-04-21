"use client";

import { useState } from "react";
import Link from "next/link";
import { ClipboardList, Clock, AlertCircle, Search, Plus, Eye, X, Trash2 } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { useData } from "@/context/DataContext";
import { useNotifications } from "@/context/NotificationContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn, daysUntil, formatDate } from "@/lib/utils";
import { Assignment } from "@/types";

type FilterKey = "all" | "urgent" | "pending";

// ─── Create assignment modal ──────────────────────────────────────────────────

function CreateAssignmentModal({ onClose }: { onClose: () => void }) {
  const { language } = useLanguage();
  const { classes, addAssignment } = useData();
  const { addNotification } = useNotifications();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [classId, setClassId] = useState(classes[0]?.id ?? "");
  const [dueDate, setDueDate] = useState("");
  const [maxGrade, setMaxGrade] = useState("100");
  const [comments, setComments] = useState("");

  const s = {
    heading:   language === "es" ? "Crear nueva tarea"     : "Create new assignment",
    titleL:    language === "es" ? "Título"                 : "Title",
    titlePh:   language === "es" ? "Ej: Página web responsive" : "E.g. Responsive Landing Page",
    descL:     language === "es" ? "Descripción"            : "Description",
    descPh:    language === "es" ? "Instrucciones para los estudiantes…" : "Instructions for students…",
    classL:    language === "es" ? "Clase"                  : "Class",
    dateL:     language === "es" ? "Fecha límite"           : "Due date",
    gradeL:    language === "es" ? "Calificación máxima"    : "Max grade",
    notesL:    language === "es" ? "Notas del profesor"     : "Teacher notes",
    notesPh:   language === "es" ? "Comentarios opcionales…": "Optional comments…",
    cancel:    language === "es" ? "Cancelar"               : "Cancel",
    create:    language === "es" ? "Crear tarea"            : "Create assignment",
  };

  function handleCreate() {
    if (!title.trim() || !classId || !dueDate) return;
    const cls = classes.find((c) => c.id === classId);
    addAssignment({
      classId,
      className: cls?.name ?? "",
      title: title.trim(),
      description: description.trim(),
      dueDate,
      maxGrade: parseInt(maxGrade) || 100,
      teacherComments: comments.trim() || undefined,
    });
    addNotification(
      language === "es"
        ? `Nueva tarea creada: ${title.trim()} — ${cls?.name ?? ""}`
        : `New assignment created: ${title.trim()} — ${cls?.name ?? ""}`,
      "assignment"
    );
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl shadow-black/40">
        <div className="flex items-center justify-between border-b border-border px-5 py-4 sticky top-0 bg-card z-10">
          <h2 className="text-base font-semibold text-foreground">{s.heading}</h2>
          <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary">
            <X className="size-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{s.titleL}</label>
            <input type="text" autoFocus value={title} onChange={(e) => setTitle(e.target.value)} placeholder={s.titlePh}
              className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{s.descL}</label>
            <textarea rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={s.descPh}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">{s.classL}</label>
              <select value={classId} onChange={(e) => setClassId(e.target.value)}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                {classes.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">{s.dateL}</label>
              <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{s.gradeL}</label>
            <input type="number" min={1} max={1000} value={maxGrade} onChange={(e) => setMaxGrade(e.target.value)}
              className="h-9 w-24 rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
          </div>

          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{s.notesL}</label>
            <textarea rows={2} value={comments} onChange={(e) => setComments(e.target.value)} placeholder={s.notesPh}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-border px-5 py-4 sticky bottom-0 bg-card">
          <Button variant="secondary" size="sm" onClick={onClose}>{s.cancel}</Button>
          <Button size="sm" onClick={handleCreate} disabled={!title.trim() || !dueDate}>{s.create}</Button>
        </div>
      </div>
    </div>
  );
}

// ─── Row ──────────────────────────────────────────────────────────────────────

function AssignmentRow({ a, isTeacher }: { a: Assignment; isTeacher: boolean }) {
  const { language } = useLanguage();
  const { deleteAssignment } = useData();
  const days = daysUntil(a.dueDate);
  const urgent = days <= 3;

  const overdueL   = language === "es" ? "Vencida"          : "Overdue";
  const dueTodayL  = language === "es" ? "Vence hoy"        : "Due today";
  const urgentL    = language === "es" ? "Urgente"          : "Urgent";
  const pendingL   = language === "es" ? "Pendiente"        : "Pending";
  const daysOvL    = language === "es" ? "días vencida"     : "days overdue";
  const daysLeftL  = language === "es" ? "días restantes"   : "days left";
  const submitL    = language === "es" ? "Entregar"         : "Submit";
  const reviewL    = language === "es" ? "Revisar entregas" : "Review submissions";
  const confirmDel = language === "es" ? "¿Eliminar esta tarea?" : "Delete this assignment?";

  function statusBadge() {
    if (days < 0)   return <Badge variant="destructive">{overdueL}</Badge>;
    if (days === 0) return <Badge variant="destructive">{dueTodayL}</Badge>;
    if (urgent)     return <Badge variant="warning">{urgentL}</Badge>;
    return <Badge variant="secondary">{pendingL}</Badge>;
  }

  return (
    <div className="group flex items-start gap-4 rounded-xl border border-border bg-card p-4 transition-all duration-150 hover:border-primary/40 hover:shadow-sm hover:shadow-black/10">
      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl mt-0.5",
        urgent ? "bg-destructive/10" : "bg-secondary")}>
        {urgent ? <AlertCircle className="size-5 text-destructive" /> : <ClipboardList className="size-5 text-muted-foreground" />}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <Link href={`/dashboard/assignments/${a.id}`} className="min-w-0">
            <h3 className="font-semibold text-foreground hover:text-primary transition-colors">{a.title}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{a.className}</p>
          </Link>
          <div className="shrink-0 flex flex-col items-end gap-1.5">
            {statusBadge()}
            <span className="text-xs text-muted-foreground">{formatDate(a.dueDate)}</span>
          </div>
        </div>

        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">{a.description}</p>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3.5" />
            {days < 0 ? `${Math.abs(days)} ${daysOvL}` : days === 0 ? dueTodayL : `${days} ${daysLeftL}`}
          </div>
          <div className="flex items-center gap-2">
            {isTeacher && (
              <button onClick={() => { if (window.confirm(confirmDel)) deleteAssignment(a.id); }}
                className="opacity-0 group-hover:opacity-100 p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-md transition-all">
                <Trash2 className="size-3.5" />
              </button>
            )}
            <Link href={`/dashboard/assignments/${a.id}`}
              className="flex items-center gap-1 text-xs text-primary font-medium hover:underline">
              {isTeacher ? (<><Eye className="size-3.5" /> {reviewL}</>) : (<>{submitL} →</>)}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AssignmentsPage() {
  const { user } = useUser();
  const { language } = useLanguage();
  const { assignments } = useData();
  const isTeacher = user?.role === "teacher";
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");
  const [showCreate, setShowCreate] = useState(false);

  const title       = language === "es" ? "Tareas"                                                   : "Assignments";
  const subtitle    = isTeacher
    ? (language === "es" ? "Revisa entregas y administra tareas." : "Review submissions and manage assignments.")
    : (language === "es" ? "Todas tus tareas en un solo lugar."   : "All your assignments in one place.");
  const createLabel = language === "es" ? "Crear tarea"      : "Create assignment";
  const searchPh    = language === "es" ? "Buscar tareas…"   : "Search assignments…";
  const emptyLabel  = language === "es" ? "No se encontraron tareas" : "No assignments found";

  const filterLabels: Record<FilterKey, string> = {
    all:     language === "es" ? "Todas"     : "All",
    urgent:  language === "es" ? "Urgentes"  : "Urgent",
    pending: language === "es" ? "Pendientes": "Pending",
  };
  const statLabels = {
    total:   language === "es" ? "Total"    : "Total",
    urgent:  language === "es" ? "Urgentes" : "Urgent",
    overdue: language === "es" ? "Vencidas" : "Overdue",
  };

  const filtered = assignments.filter((a) => {
    const matchSearch = a.title.toLowerCase().includes(search.toLowerCase()) || a.className.toLowerCase().includes(search.toLowerCase());
    const days = daysUntil(a.dueDate);
    const matchFilter = filter === "all" ? true : filter === "urgent" ? days <= 3 : days > 3;
    return matchSearch && matchFilter;
  });
  filtered.sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {isTeacher && (
          <Button className="gap-2" onClick={() => setShowCreate(true)}>
            <Plus className="size-4" /> {createLabel}
          </Button>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input type="text" placeholder={searchPh} value={search} onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <div className="flex gap-1 rounded-lg border border-border bg-card p-1">
          {(["all", "urgent", "pending"] as FilterKey[]).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={cn("rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                filter === f ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground hover:bg-secondary")}>
              {filterLabels[f]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {[
          { label: statLabels.total,   value: assignments.length,                                                                            color: "text-foreground" },
          { label: statLabels.urgent,  value: assignments.filter(a => daysUntil(a.dueDate) <= 3 && daysUntil(a.dueDate) >= 0).length,         color: "text-destructive" },
          { label: statLabels.overdue, value: assignments.filter(a => daysUntil(a.dueDate) < 0).length,                                       color: "text-warning" },
        ].map((s) => (
          <div key={s.label} className="rounded-xl border border-border bg-card p-4 text-center">
            <p className={cn("text-2xl font-bold", s.color)}>{s.value}</p>
            <p className="text-xs text-muted-foreground">{s.label}</p>
          </div>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20">
          <ClipboardList className="mb-3 size-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">{emptyLabel}</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => <AssignmentRow key={a.id} a={a} isTeacher={isTeacher} />)}
        </div>
      )}

      {showCreate && <CreateAssignmentModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
