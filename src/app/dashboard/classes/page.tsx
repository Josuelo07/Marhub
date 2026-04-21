"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Plus, Users, BookOpen, ArrowRight, X, Trash2 } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { useData, CLASS_COLORS } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

// ─── Available colors ─────────────────────────────────────────────────────────

const COLOR_OPTIONS = ["violet", "blue", "pink", "emerald", "amber", "cyan"];

// ─── Create class modal ───────────────────────────────────────────────────────

function CreateClassModal({ onClose }: { onClose: () => void }) {
  const { user } = useUser();
  const { language } = useLanguage();
  const { addClass } = useData();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState("violet");

  const strings = {
    title:       language === "es" ? "Crear nueva clase"   : "Create new class",
    nameLabel:   language === "es" ? "Nombre de la clase"  : "Class name",
    namePh:      language === "es" ? "Ej: Programación Web": "E.g. Web Development",
    descLabel:   language === "es" ? "Descripción"         : "Description",
    descPh:      language === "es" ? "¿De qué trata esta clase?" : "What is this class about?",
    colorLabel:  language === "es" ? "Color"               : "Color",
    cancel:      language === "es" ? "Cancelar"            : "Cancel",
    create:      language === "es" ? "Crear clase"         : "Create class",
  };

  function handleCreate() {
    if (!name.trim()) return;
    addClass({
      name: name.trim(),
      teacherId: user?.id ?? "",
      teacherName: user?.name ?? "Teacher",
      description: description.trim(),
      color,
      studentCount: 0,
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md mx-4 rounded-2xl border border-border bg-card shadow-2xl shadow-black/40 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <h2 className="text-base font-semibold text-foreground">{strings.title}</h2>
          <button onClick={onClose} className="p-1 text-muted-foreground hover:text-foreground rounded-md hover:bg-secondary">
            <X className="size-4" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{strings.nameLabel}</label>
            <input
              type="text" autoFocus value={name} onChange={(e) => setName(e.target.value)}
              placeholder={strings.namePh}
              className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{strings.descLabel}</label>
            <textarea
              rows={3} value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder={strings.descPh}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-foreground">{strings.colorLabel}</label>
            <div className="flex gap-2">
              {COLOR_OPTIONS.map((c) => {
                const colors = CLASS_COLORS[c] ?? CLASS_COLORS.violet;
                return (
                  <button
                    key={c}
                    onClick={() => setColor(c)}
                    className={cn(
                      "size-8 rounded-full border-2 transition-all",
                      colors.bg,
                      color === c ? "border-foreground scale-110" : "border-transparent"
                    )}
                  />
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-border px-5 py-4">
          <Button variant="secondary" size="sm" onClick={onClose}>{strings.cancel}</Button>
          <Button size="sm" onClick={handleCreate} disabled={!name.trim()}>{strings.create}</Button>
        </div>
      </div>
    </div>
  );
}

// ─── Class card ───────────────────────────────────────────────────────────────

function ClassCard({ c, isTeacher }: { c: { id: string; name: string; teacherName: string; description: string; color: string; studentCount: number; topicCount: number }; isTeacher: boolean }) {
  const { language } = useLanguage();
  const { deleteClass } = useData();
  const colors = CLASS_COLORS[c.color] ?? CLASS_COLORS.violet;

  const labels = {
    topics:     language === "es" ? "temas"         : "topics",
    students:   language === "es" ? "estudiantes"   : "students",
    lessons:    language === "es" ? "lecciones"     : "lessons",
    manage:     language === "es" ? "Administrar"   : "Manage",
    viewTopics: language === "es" ? "Ver temas"     : "View topics",
    confirmDel: language === "es" ? "¿Eliminar esta clase?" : "Delete this class?",
  };

  function handleDelete() {
    if (window.confirm(labels.confirmDel)) {
      deleteClass(c.id);
    }
  }

  return (
    <div className={cn(
      "group relative overflow-hidden rounded-xl border bg-card p-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/20",
      colors.border
    )}>
      <div className={cn("absolute inset-0 opacity-20 pointer-events-none", colors.bg)} />

      <div className="relative">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <h3 className={cn("font-semibold text-foreground", colors.text)}>{c.name}</h3>
            <p className="text-xs text-muted-foreground mt-0.5">{c.teacherName}</p>
          </div>
          <Badge variant="secondary" className="shrink-0 text-[10px]">
            {c.topicCount} {labels.topics}
          </Badge>
        </div>

        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{c.description}</p>

        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span className="flex items-center gap-1.5">
            <Users className="size-3.5" /> {c.studentCount} {labels.students}
          </span>
          <span className="flex items-center gap-1.5">
            <BookOpen className="size-3.5" /> {c.topicCount} {labels.lessons}
          </span>
        </div>

        {isTeacher ? (
          <div className="flex gap-2">
            <Button variant="destructive" size="sm" className="text-xs h-7 px-3" onClick={handleDelete}>
              <Trash2 className="size-3 mr-1" />
            </Button>
            <Button size="sm" className="flex-1 text-xs" asChild>
              <Link href={`/dashboard/classes/${c.id}`}>{labels.manage}</Link>
            </Button>
          </div>
        ) : (
          <Link href={`/dashboard/classes/${c.id}`} className={cn("flex items-center gap-1 text-xs font-medium transition-colors", colors.text)}>
            {labels.viewTopics} <ArrowRight className="size-3" />
          </Link>
        )}
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ClassesPage() {
  const { user } = useUser();
  const { t, language } = useLanguage();
  const { classes } = useData();
  const isTeacher = user?.role === "teacher";
  const [search, setSearch] = useState("");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = classes.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.teacherName.toLowerCase().includes(search.toLowerCase())
  );

  const title    = isTeacher
    ? (language === "es" ? "Mis Clases"  : "My Classes")
    : (language === "es" ? "Tus Clases"  : "Your Classes");
  const subtitle = isTeacher
    ? (language === "es" ? "Administra tus clases, temas y tareas." : "Manage your classes, topics, and assignments.")
    : (language === "es" ? "Accede a tus cursos y materiales de aprendizaje." : "Access your enrolled courses and learning materials.");
  const searchPh = language === "es" ? "Buscar clases…" : "Search classes…";
  const empty    = language === "es" ? "No se encontraron clases" : "No classes found";

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {isTeacher && (
          <Button className="gap-2" onClick={() => setShowCreate(true)}>
            <Plus className="size-4" />
            {t.sidebar.createClass}
          </Button>
        )}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input type="text" placeholder={searchPh} value={search} onChange={(e) => setSearch(e.target.value)}
          className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20">
          <BookOpen className="mb-3 size-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">{empty}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <ClassCard key={c.id} c={c} isTeacher={isTeacher} />
          ))}
        </div>
      )}

      {showCreate && <CreateClassModal onClose={() => setShowCreate(false)} />}
    </div>
  );
}
