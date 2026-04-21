"use client";

import { use, useState } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Play, FileText, Clock, Plus, Search, Trash2, X } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { useData, CLASS_COLORS } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { Topic } from "@/types";

// ─── Add topic modal ──────────────────────────────────────────────────────────

function AddTopicModal({ classId, onClose }: { classId: string; onClose: () => void }) {
  const { language } = useLanguage();
  const { addTopic } = useData();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [type, setType] = useState<Topic["type"]>("lesson");
  const [duration, setDuration] = useState("20 min");

  const s = {
    heading:   language === "es" ? "Agregar tema"           : "Add topic",
    titleL:    language === "es" ? "Título del tema"        : "Topic title",
    titlePh:   language === "es" ? "Ej: Introducción a CSS" : "E.g. Introduction to CSS",
    contentL:  language === "es" ? "Contenido / descripción": "Content / description",
    contentPh: language === "es" ? "Describe brevemente el contenido de este tema" : "Briefly describe this topic's content",
    typeL:     language === "es" ? "Tipo"                   : "Type",
    durationL: language === "es" ? "Duración"               : "Duration",
    durationPh:language === "es" ? "Ej: 20 min"             : "E.g. 20 min",
    cancel:    language === "es" ? "Cancelar"               : "Cancel",
    add:       language === "es" ? "Agregar"                : "Add",
  };

  const types: { value: Topic["type"]; label: string }[] = [
    { value: "lesson",   label: language === "es" ? "Lección"   : "Lesson" },
    { value: "video",    label: "Video" },
    { value: "document", label: language === "es" ? "Documento" : "Document" },
  ];

  function handleAdd() {
    if (!title.trim()) return;
    addTopic(classId, {
      title: title.trim(),
      content: content.trim() || "—",
      type,
      duration: duration.trim() || "—",
    });
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fade-in">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md mx-4 rounded-2xl border border-border bg-card shadow-2xl shadow-black/40 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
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
            <label className="text-sm font-medium text-foreground">{s.contentL}</label>
            <textarea rows={3} value={content} onChange={(e) => setContent(e.target.value)} placeholder={s.contentPh}
              className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">{s.typeL}</label>
              <div className="flex flex-col gap-1">
                {types.map((t) => (
                  <button key={t.value} onClick={() => setType(t.value)}
                    className={cn("rounded-lg border px-3 py-1.5 text-xs font-medium transition-all text-left",
                      type === t.value ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground hover:border-border/80"
                    )}>
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">{s.durationL}</label>
              <input type="text" value={duration} onChange={(e) => setDuration(e.target.value)} placeholder={s.durationPh}
                className="h-9 w-full rounded-lg border border-border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
        </div>
        <div className="flex justify-end gap-2 border-t border-border px-5 py-4">
          <Button variant="secondary" size="sm" onClick={onClose}>{s.cancel}</Button>
          <Button size="sm" onClick={handleAdd} disabled={!title.trim()}>{s.add}</Button>
        </div>
      </div>
    </div>
  );
}

// ─── Topic card ───────────────────────────────────────────────────────────────

const TYPE_ICON = { lesson: BookOpen, video: Play, document: FileText } as const;

function TopicCard({ topic, classId, isTeacher }: { topic: Topic; classId: string; isTeacher: boolean }) {
  const { language } = useLanguage();
  const { deleteTopic } = useData();
  const Icon = TYPE_ICON[topic.type];
  const typeColors = {
    lesson:   "bg-primary/10 text-primary",
    video:    "bg-violet-500/10 text-violet-400",
    document: "bg-emerald-500/10 text-emerald-400",
  };

  const assignmentLabel = language === "es" ? "Tarea"   : "Assignment";
  const openLabel       = language === "es" ? "Abrir"   : "Open";
  const confirmDel      = language === "es" ? "¿Eliminar este tema?" : "Delete this topic?";

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:border-border/80 hover:-translate-y-0.5 hover:shadow-md hover:shadow-black/10">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", typeColors[topic.type])}>
          <Icon className="size-5" />
        </div>
        <div className="flex items-center gap-2">
          {topic.assignmentId && <Badge variant="warning" className="text-[10px]">{assignmentLabel}</Badge>}
          <Badge variant="secondary" className="text-[10px] capitalize">{topic.type}</Badge>
        </div>
      </div>

      <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">{topic.title}</h3>
      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{topic.content}</p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" /> {topic.duration}
        </div>
        <div className="flex gap-2">
          {isTeacher && (
            <Button variant="destructive" size="sm" className="text-xs h-7 px-2"
              onClick={() => { if (window.confirm(confirmDel)) deleteTopic(classId, topic.id); }}>
              <Trash2 className="size-3" />
            </Button>
          )}
          {!isTeacher && (
            <Link href={`/dashboard/classes/${classId}/${topic.id}`}
              className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
              {openLabel} <BookOpen className="size-3" />
            </Link>
          )}
          {isTeacher && (
            <Link href={`/dashboard/classes/${classId}/${topic.id}`}
              className="inline-flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/20 transition-colors">
              {openLabel} <BookOpen className="size-3" />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ClassDetailPage({ params }: { params: Promise<{ classId: string }> }) {
  const { classId } = use(params);
  const { user } = useUser();
  const { language } = useLanguage();
  const { classes, getTopics } = useData();
  const isTeacher = user?.role === "teacher";
  const [search, setSearch] = useState("");
  const [showAddTopic, setShowAddTopic] = useState(false);

  const classInfo = classes.find((c) => c.id === classId);
  const rawTopics = getTopics(classId);
  const colors = CLASS_COLORS[classInfo?.color ?? "violet"] ?? CLASS_COLORS.violet;

  const labels = {
    back:     language === "es" ? "Volver a Clases"         : "Back to Classes",
    students: language === "es" ? "estudiantes"             : "students",
    topics:   language === "es" ? "temas"                   : "topics",
    addTopic: language === "es" ? "Agregar tema"            : "Add topic",
    searchPh: language === "es" ? "Buscar temas…"           : "Search topics…",
    empty:    language === "es" ? "No se encontraron temas" : "No topics found",
  };

  const filtered = rawTopics.filter(
    (t) =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.content.toLowerCase().includes(search.toLowerCase())
  );

  if (!classInfo) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">{language === "es" ? "Clase no encontrada." : "Class not found."}</p>
        <Link href="/dashboard/classes" className="mt-4 text-sm text-primary hover:underline">← {labels.back}</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <Link href="/dashboard/classes" className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="size-4" /> {labels.back}
        </Link>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <div className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl text-xl", colors.bg, colors.text)}>
              <BookOpen className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">{classInfo.name}</h1>
              <p className="text-sm text-muted-foreground">
                {classInfo.teacherName} · {classInfo.studentCount} {labels.students} · {rawTopics.length} {labels.topics}
              </p>
            </div>
          </div>
          {isTeacher && (
            <Button className="gap-2 shrink-0" onClick={() => setShowAddTopic(true)}>
              <Plus className="size-4" /> {labels.addTopic}
            </Button>
          )}
        </div>
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <input type="text" placeholder={labels.searchPh} value={search} onChange={(e) => setSearch(e.target.value)}
          className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" />
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-20">
          <BookOpen className="mb-3 size-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">{labels.empty}</p>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((topic) => (
            <TopicCard key={topic.id} topic={topic} classId={classId} isTeacher={isTeacher} />
          ))}
        </div>
      )}

      {showAddTopic && <AddTopicModal classId={classId} onClose={() => setShowAddTopic(false)} />}
    </div>
  );
}
