"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, BookOpen, Play, FileText, Clock, ExternalLink } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { useData } from "@/context/DataContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export default function TopicDetailPage({
  params,
}: {
  params: Promise<{ classId: string; topicId: string }>;
}) {
  const { classId, topicId } = use(params);
  const { user } = useUser();
  const { language } = useLanguage();
  const isTeacher = user?.role === "teacher";

  const strings = {
    notFound:      language === "es" ? "Tema no encontrado."      : "Topic not found.",
    backToClass:   language === "es" ? "Volver a la clase"        : "Back to class",
    backToTopics:  language === "es" ? "Volver a temas"           : "Back to topics",
    editTopic:     language === "es" ? "Editar tema"              : "Edit topic",
    content:       language === "es" ? "Contenido"                : "Content",
    hasAssignment: language === "es" ? "Tiene tarea"              : "Has assignment",
    assignmentLinked: language === "es" ? "Tarea vinculada a este tema" : "Assignment linked to this topic",
    manage:        language === "es" ? "Administrar"              : "Manage",
    open:          language === "es" ? "Abrir"                    : "Open",
    goToAssign:    language === "es" ? "Ir a la tarea →"          : "Go to assignment →",
    lessonLabel:   language === "es" ? "Lección"                  : "Lesson",
    videoLabel:    language === "es" ? "Video"                    : "Video",
    documentLabel: language === "es" ? "Documento"                : "Document",
    extendedP:     language === "es"
      ? "Este tema cubre conceptos fundamentales para tu progreso en el curso. Toma notas y consulta los materiales cuando lo necesites. Usa la sección de chat si tienes dudas con tus compañeros o tu profesor."
      : "This topic covers foundational concepts essential for your progression through the course. Take notes as you go and refer back to the materials as needed. Use the chat section to ask questions to your peers and teacher.",
    bullet1:       language === "es" ? "Entiende la teoría central y los principios básicos." : "Understand the core theory and underlying principles.",
    bullet2:       language === "es" ? "Aplica los conceptos con los ejemplos y ejercicios."   : "Apply concepts through the provided examples and exercises.",
    bullet3:       language === "es" ? "Completa la tarea vinculada para afianzar lo aprendido." : "Complete the linked assignment to solidify your understanding.",
  };

  const { classes, getTopics, assignments } = useData();

  const classInfo = classes.find((c) => c.id === classId);
  const topicsList = getTopics(classId);
  const topic = topicsList.find((t) => t.id === topicId);
  const assignment = topic?.assignmentId
    ? assignments.find((a) => a.id === topic.assignmentId)
    : null;

  if (!topic) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">{strings.notFound}</p>
        <Link href={`/dashboard/classes/${classId}`} className="mt-4 text-sm text-primary hover:underline">
          ← {strings.backToClass}
        </Link>
      </div>
    );
  }

  const TYPE_META = {
    lesson:   { icon: BookOpen, label: strings.lessonLabel,   color: "text-primary bg-primary/10" },
    video:    { icon: Play,     label: strings.videoLabel,    color: "text-violet-400 bg-violet-500/10" },
    document: { icon: FileText, label: strings.documentLabel, color: "text-emerald-400 bg-emerald-500/10" },
  };

  const meta = TYPE_META[topic.type];
  const Icon = meta.icon;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div>
        <Link
          href={`/dashboard/classes/${classId}`}
          className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="size-4" />
          {classInfo?.name ?? strings.backToClass}
        </Link>

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className={cn("flex size-12 shrink-0 items-center justify-center rounded-xl", meta.color)}>
              <Icon className="size-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Badge variant="secondary" className="text-[10px] capitalize">{meta.label}</Badge>
                {assignment && <Badge variant="warning" className="text-[10px]">{strings.hasAssignment}</Badge>}
              </div>
              <h1 className="text-2xl font-bold text-foreground">{topic.title}</h1>
              <div className="flex items-center gap-1.5 mt-1 text-sm text-muted-foreground">
                <Clock className="size-3.5" />
                {topic.duration}
              </div>
            </div>
          </div>
          {isTeacher && <Button variant="secondary" size="sm">{strings.editTopic}</Button>}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
          {strings.content}
        </h2>
        <div className="prose prose-sm max-w-none text-foreground/90 leading-relaxed">
          <p>{topic.content}</p>
          <p className="mt-4 text-muted-foreground">{strings.extendedP}</p>
          <ul className="mt-4 space-y-2 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
              {strings.bullet1}
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
              {strings.bullet2}
            </li>
            <li className="flex items-start gap-2">
              <span className="mt-1.5 size-1.5 rounded-full bg-primary shrink-0" />
              {strings.bullet3}
            </li>
          </ul>
        </div>
      </div>

      {assignment && (
        <div className="rounded-xl border border-warning/30 bg-warning/5 p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-warning mb-1">
                {strings.assignmentLinked}
              </p>
              <h3 className="text-base font-semibold text-foreground">{assignment.title}</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{assignment.description}</p>
            </div>
            <Button size="sm" className="shrink-0" asChild>
              <Link href={`/dashboard/assignments/${assignment.id}`}>
                {isTeacher ? strings.manage : strings.open} <ExternalLink className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      )}

      <div className="flex items-center justify-between pt-2">
        <Button variant="secondary" size="sm" asChild>
          <Link href={`/dashboard/classes/${classId}`}>
            <ArrowLeft className="size-4" /> {strings.backToTopics}
          </Link>
        </Button>
        {!isTeacher && assignment && (
          <Button size="sm" asChild>
            <Link href={`/dashboard/assignments/${assignment.id}`}>
              {strings.goToAssign}
            </Link>
          </Button>
        )}
      </div>
    </div>
  );
}
