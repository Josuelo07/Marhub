"use client";

import { use, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft, Calendar, Clock, Upload, CheckCircle,
  FileText, Star, MessageSquare, Send, Users, Loader2,
} from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { useData } from "@/context/DataContext";
import { useNotifications } from "@/context/NotificationContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn, daysUntil, formatDate } from "@/lib/utils";

// ─── Student submission ───────────────────────────────────────────────────────

function StudentSubmission({ assignmentId }: { assignmentId: string }) {
  const { language } = useLanguage();
  const { user } = useUser();
  const { submitAssignment, getSubmission, assignments } = useData();
  const { addNotification } = useNotifications();
  const existing = getSubmission(assignmentId, user?.id ?? "");

  const [content, setContent] = useState("");
  const [fileName, setFileName] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const s = {
    title:       language === "es" ? "Tu entrega"                           : "Your submission",
    written:     language === "es" ? "Respuesta escrita"                    : "Written response",
    optional:    language === "es" ? "(opcional)"                           : "(optional)",
    writeHere:   language === "es" ? "Escribe tu respuesta o notas aquí…"   : "Write your answer or notes here…",
    attachFile:  language === "es" ? "Adjuntar archivo"                     : "Attach file",
    clickUpload: language === "es" ? "Haz clic para subir un archivo"       : "Click to upload file",
    fileHint:    language === "es" ? "PDF, ZIP, imágenes — hasta 50MB"      : "PDF, ZIP, images — up to 50MB",
    submitBtn:   language === "es" ? "Enviar tarea"                         : "Submit assignment",
    submittingL: language === "es" ? "Enviando…"                            : "Submitting…",
    received:    language === "es" ? "¡Entrega recibida!"                   : "Submission received!",
    awaiting:    language === "es" ? "Esperando revisión"                   : "Awaiting review",
    graded:      language === "es" ? "Calificada"                           : "Graded",
    grade:       language === "es" ? "Calificación"                         : "Grade",
    feedback:    language === "es" ? "Comentarios del profesor"             : "Teacher feedback",
  };

  // Already submitted — show it
  if (existing) {
    const isGraded = existing.status === "graded";
    return (
      <div className={cn("rounded-xl border p-6", isGraded ? "border-primary/30 bg-primary/5" : "border-success/30 bg-success/5")}>
        <div className="flex items-center gap-3 mb-4">
          <div className={cn("flex size-10 items-center justify-center rounded-xl", isGraded ? "bg-primary/15" : "bg-success/15")}>
            <CheckCircle className={cn("size-5", isGraded ? "text-primary" : "text-success")} />
          </div>
          <div>
            <p className="font-semibold text-foreground">{s.received}</p>
            <p className="text-xs text-muted-foreground">
              {isGraded ? s.graded : s.awaiting}
            </p>
          </div>
        </div>
        {existing.content && (
          <div className="rounded-lg border border-border bg-background p-4 text-sm text-foreground/80 mb-3">
            {existing.content}
          </div>
        )}
        {existing.fileUrl && (
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <FileText className="size-4" /> {existing.fileUrl}
          </div>
        )}
        {isGraded && existing.grade != null && (
          <div className="mt-4 rounded-xl border border-border bg-background p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.grade}</p>
              <span className="text-lg font-bold text-success">{existing.grade}/100</span>
            </div>
            {existing.feedback && (
              <p className="text-sm text-foreground/80 italic border-l-2 border-primary/40 pl-3">{existing.feedback}</p>
            )}
          </div>
        )}
      </div>
    );
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!content && !fileName) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 600));
    submitAssignment(assignmentId, user?.id ?? "", content || undefined, fileName || undefined);
    const assignmentTitle = assignments.find((a) => a.id === assignmentId)?.title ?? "";
    addNotification(
      language === "es"
        ? `Entrega enviada: ${assignmentTitle}`
        : `Assignment submitted: ${assignmentTitle}`,
      "submission"
    );
    setSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-xl border border-border bg-card p-6 space-y-4">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{s.title}</h2>

      <div>
        <label className="text-sm font-medium text-foreground block mb-1.5">
          {s.written} <span className="text-muted-foreground font-normal">{s.optional}</span>
        </label>
        <textarea rows={5} value={content} onChange={(e) => setContent(e.target.value)} placeholder={s.writeHere}
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" />
      </div>

      <div>
        <label className="text-sm font-medium text-foreground block mb-1.5">
          {s.attachFile} <span className="text-muted-foreground font-normal">{s.optional}</span>
        </label>
        <label className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-background/50 px-6 py-8 cursor-pointer hover:border-primary/50 hover:bg-primary/5 transition-colors">
          <Upload className="mb-2 size-6 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">{fileName || s.clickUpload}</span>
          <span className="mt-1 text-xs text-muted-foreground">{s.fileHint}</span>
          <input type="file" className="sr-only" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
        </label>
      </div>

      <Button type="submit" className="w-full gap-2" disabled={(!content && !fileName) || submitting}>
        {submitting ? (<><Loader2 className="size-4 animate-spin" /> {s.submittingL}</>) : (<><Send className="size-4" /> {s.submitBtn}</>)}
      </Button>
    </form>
  );
}

// ─── Teacher review panel ─────────────────────────────────────────────────────

function TeacherReview({ assignmentId }: { assignmentId: string }) {
  const { language } = useLanguage();
  const { getSubmissionsForAssignment, gradeSubmission, assignments } = useData();
  const { addNotification } = useNotifications();
  const subs = getSubmissionsForAssignment(assignmentId);

  const [grades, setGrades] = useState<Record<string, string>>({});
  const [feedbacks, setFeedbacks] = useState<Record<string, string>>({});

  const strings = {
    header:     language === "es" ? "Entregas de estudiantes" : "Student submissions",
    submitted:  language === "es" ? "entregadas"              : "submitted",
    noSubs:     language === "es" ? "Aún no hay entregas"     : "No submissions yet",
    pendingRev: language === "es" ? "Pendiente"               : "Pending",
    gradedL:    language === "es" ? "Calificada"              : "Graded",
    gradePh:    language === "es" ? "Nota /100"               : "Grade /100",
    feedbackPh: language === "es" ? "Comentarios…"            : "Feedback…",
    gradeBtn:   language === "es" ? "Calificar"               : "Grade",
  };

  function handleGrade(subId: string) {
    const g = parseInt(grades[subId] ?? "");
    if (isNaN(g) || g < 0 || g > 100) return;
    gradeSubmission(subId, g, feedbacks[subId] ?? "");
    const assignTitle = assignments.find((a) => a.id === assignmentId)?.title ?? "";
    addNotification(
      language === "es"
        ? `Entrega calificada: ${assignTitle} — ${g}/100`
        : `Submission graded: ${assignTitle} — ${g}/100`,
      "grade"
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold text-foreground">{strings.header}</h2>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Users className="size-3.5" /> {subs.length} {strings.submitted}
        </div>
      </div>

      {subs.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
          <FileText className="mb-2 size-8 opacity-40" />
          <p className="text-sm">{strings.noSubs}</p>
        </div>
      ) : (
        <div className="divide-y divide-border">
          {subs.map((sub) => {
            const isGraded = sub.status === "graded";
            return (
              <div key={sub.id} className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="flex size-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                      {sub.studentId.slice(0, 2).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">{sub.studentId}</p>
                      <p className="text-xs text-muted-foreground">{new Date(sub.submittedAt).toLocaleString()}</p>
                    </div>
                  </div>
                  <Badge variant={isGraded ? "default" : "warning"} className="text-[10px]">
                    {isGraded ? `${strings.gradedL}: ${sub.grade}/100` : strings.pendingRev}
                  </Badge>
                </div>

                {sub.content && (
                  <div className="rounded-lg border border-border bg-background/50 px-4 py-3 text-sm text-muted-foreground mb-3 line-clamp-3">
                    {sub.content}
                  </div>
                )}
                {sub.fileUrl && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-3">
                    <FileText className="size-3.5" /> {sub.fileUrl}
                  </div>
                )}

                {!isGraded && (
                  <div className="flex gap-2">
                    <div className="flex items-center gap-2 flex-1">
                      <div className="relative flex-1">
                        <Star className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
                        <input type="number" min={0} max={100}
                          placeholder={strings.gradePh}
                          value={grades[sub.id] ?? ""}
                          onChange={(e) => setGrades((p) => ({ ...p, [sub.id]: e.target.value }))}
                          className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                      <div className="flex-1">
                        <input type="text"
                          placeholder={strings.feedbackPh}
                          value={feedbacks[sub.id] ?? ""}
                          onChange={(e) => setFeedbacks((p) => ({ ...p, [sub.id]: e.target.value }))}
                          className="h-8 w-full rounded-lg border border-border bg-background px-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring" />
                      </div>
                    </div>
                    <Button size="sm" className="h-8 text-xs px-3" onClick={() => handleGrade(sub.id)}
                      disabled={!grades[sub.id]}>
                      <CheckCircle className="size-3.5" /> {strings.gradeBtn}
                    </Button>
                  </div>
                )}

                {isGraded && sub.feedback && (
                  <p className="text-xs text-foreground/80 italic border-l-2 border-primary/40 pl-3 mt-2">{sub.feedback}</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AssignmentDetailPage({ params }: { params: Promise<{ assignmentId: string }> }) {
  const { assignmentId } = use(params);
  const { user } = useUser();
  const { language } = useLanguage();
  const { assignments } = useData();
  const isTeacher = user?.role === "teacher";

  const s = {
    backToList:    language === "es" ? "Tareas"              : "Assignments",
    notFound:      language === "es" ? "Tarea no encontrada." : "Assignment not found.",
    backLink:      language === "es" ? "Volver a tareas"     : "Back to assignments",
    overdue:       language === "es" ? "Vencida"             : "Overdue",
    dueToday:      language === "es" ? "Vence hoy"           : "Due today",
    urgent:        language === "es" ? "Urgente"             : "Urgent",
    pending:       language === "es" ? "Pendiente"           : "Pending",
    instructions:  language === "es" ? "Instrucciones"       : "Instructions",
    teacherNote:   language === "es" ? "Nota del profesor"   : "Teacher note",
    dueOn:         language === "es" ? "Fecha límite"        : "Due",
    daysOverdue:   language === "es" ? "días vencida"        : "days overdue",
    daysRemaining: language === "es" ? "días restantes"      : "days remaining",
    maxGrade:      language === "es" ? "Máx. calif.:"        : "Max grade:",
  };

  const assignment = assignments.find((a) => a.id === assignmentId);

  if (!assignment) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <p className="text-muted-foreground">{s.notFound}</p>
        <Link href="/dashboard/assignments" className="mt-4 text-sm text-primary hover:underline">← {s.backLink}</Link>
      </div>
    );
  }

  const days = daysUntil(assignment.dueDate);
  const urgent = days >= 0 && days <= 3;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <Link href="/dashboard/assignments" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
        <ArrowLeft className="size-4" /> {s.backToList}
      </Link>

      <div className="rounded-xl border border-border bg-card p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between mb-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1">{assignment.className}</p>
            <h1 className="text-xl font-bold text-foreground">{assignment.title}</h1>
          </div>
          <div className="flex flex-col items-end gap-2 shrink-0">
            {days < 0 ? <Badge variant="destructive">{s.overdue}</Badge>
              : days === 0 ? <Badge variant="destructive">{s.dueToday}</Badge>
              : urgent ? <Badge variant="warning">{s.urgent}</Badge>
              : <Badge variant="secondary">{s.pending}</Badge>}
            <span className="text-xs text-muted-foreground">{formatDate(assignment.dueDate)}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground border-t border-border pt-4">
          <span className="flex items-center gap-1.5"><Calendar className="size-3.5" /> {s.dueOn} {formatDate(assignment.dueDate)}</span>
          <span className="flex items-center gap-1.5"><Clock className="size-3.5" />
            {days < 0 ? `${Math.abs(days)} ${s.daysOverdue}` : days === 0 ? s.dueToday : `${days} ${s.daysRemaining}`}</span>
          <span className="flex items-center gap-1.5"><Star className="size-3.5" /> {s.maxGrade} {assignment.maxGrade}</span>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-6">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">{s.instructions}</h2>
        <p className="text-sm leading-relaxed text-foreground/90">{assignment.description}</p>
        {assignment.teacherComments && (
          <div className="mt-4 flex gap-3 rounded-lg border border-primary/20 bg-primary/5 p-4">
            <MessageSquare className="size-4 text-primary mt-0.5 shrink-0" />
            <div>
              <p className="text-xs font-semibold text-primary mb-1">{s.teacherNote}</p>
              <p className="text-sm text-foreground/80">{assignment.teacherComments}</p>
            </div>
          </div>
        )}
      </div>

      {isTeacher ? <TeacherReview assignmentId={assignment.id} /> : <StudentSubmission assignmentId={assignment.id} />}
    </div>
  );
}
