"use client";

import Link from "next/link";
import { BookOpen, ClipboardList, Clock, ArrowRight, AlertCircle } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { useData } from "@/context/DataContext";
import { DashboardCalendar } from "@/components/dashboard/DashboardCalendar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn, daysUntil, formatDate } from "@/lib/utils";

// ─── Stat card ────────────────────────────────────────────────────────────────

function StatCard({
  icon: Icon, label, value, colorClass,
}: { icon: React.ElementType; label: string; value: number; colorClass: string }) {
  return (
    <div className="flex items-center gap-4 rounded-xl border border-border bg-card p-4">
      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", colorClass)}>
        <Icon className="size-5" />
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground">{label}</p>
      </div>
    </div>
  );
}

// ─── Task row ────────────────────────────────────────────────────────────────

function TaskRow({ id, title, className, dueDate }: {
  id: string; title: string; className: string; dueDate: string;
}) {
  const { t, language } = useLanguage();
  const days = daysUntil(dueDate);
  const urgent = days <= 3;
  const leftLabel = language === "es" ? "restantes" : "left";

  return (
    <Link
      href={`/dashboard/assignments/${id}`}
      className="flex items-center gap-3 px-4 py-3 transition-colors hover:bg-secondary/50 group"
    >
      <div className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-lg",
        urgent ? "bg-destructive/10" : "bg-secondary"
      )}>
        {urgent
          ? <AlertCircle className="size-4 text-destructive" />
          : <Clock className="size-4 text-muted-foreground" />
        }
      </div>

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground group-hover:text-primary transition-colors">
          {title}
        </p>
        <p className="truncate text-xs text-muted-foreground">{className}</p>
      </div>

      <div className="shrink-0 text-right">
        <Badge variant={urgent ? "destructive" : "secondary"} className="text-[11px]">
          {formatDate(dueDate)}
        </Badge>
        <p className="mt-0.5 text-[10px] text-muted-foreground">
          {days === 0 ? t.common.dueToday : days < 0 ? t.common.overdue : `${days}d ${leftLabel}`}
        </p>
      </div>
    </Link>
  );
}

// ─── Teacher panel ────────────────────────────────────────────────────────────

function TeacherPanel() {
  const { t, language } = useLanguage();
  const reviewLabel = language === "es" ? "Revisar" : "Review";
  const agoLabel = language === "es" ? "hace" : "";

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold text-foreground">{t.dashboard.recentSubmissions}</h2>
        <span className="text-xs text-muted-foreground">3 {t.dashboard.pendingReview}</span>
      </div>
      <div className="divide-y divide-border">
        {[
          { student: "Alex Johnson",  assignment: "Responsive Landing Page",     class: "Web Dev 101",      time: "2h" },
          { student: "María García",  assignment: "Linked List Implementation",  class: "Data Structures",  time: "5h" },
          { student: "Kevin Liu",     assignment: "Color System",                class: "UI/UX Design",     time: "1d" },
        ].map((s) => (
          <div key={s.student} className="flex items-center gap-3 px-4 py-3 hover:bg-secondary/50 transition-colors">
            <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
              {s.student.slice(0,2).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{s.student}</p>
              <p className="truncate text-xs text-muted-foreground">{s.assignment} · {s.class}</p>
            </div>
            <div className="shrink-0 flex flex-col items-end gap-1">
              <span className="text-[10px] text-muted-foreground">{agoLabel} {s.time}</span>
              <Badge variant="warning" className="text-[10px]">{reviewLabel}</Badge>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { user } = useUser();
  const { t } = useLanguage();
  const { classes, assignments, calendarEvents } = useData();
  const firstName = user?.name?.split(" ")[0] ?? "";
  const isTeacher = user?.role === "teacher";

  const pendingAssignments = assignments
    .filter((a) => daysUntil(a.dueDate) >= 0)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {t.dashboard.welcome}, {firstName} 👋
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {isTeacher
              ? t.dashboard.subtitleTeacher(pendingAssignments.length)
              : t.dashboard.subtitleStudent(pendingAssignments.length)}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" asChild>
            <Link href="/dashboard/classes">
              <BookOpen className="size-4" />
              {t.sidebar.classes}
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="/dashboard/assignments">
              <ClipboardList className="size-4" />
              {t.sidebar.assignments}
            </Link>
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard icon={BookOpen}      label={t.dashboard.enrolledClasses}   value={classes.length}                                              colorClass="bg-primary/10 text-primary" />
        <StatCard icon={ClipboardList} label={t.dashboard.pendingTasks}      value={pendingAssignments.length}                                        colorClass="bg-warning/10 text-warning" />
        <StatCard icon={Clock}         label={t.dashboard.upcomingDeadlines} value={pendingAssignments.filter(a => daysUntil(a.dueDate) <= 7).length} colorClass="bg-destructive/10 text-destructive" />
      </div>

      {/* Two-column layout */}
      <div className="grid gap-5 xl:grid-cols-2">
        {isTeacher ? (
          <TeacherPanel />
        ) : (
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="text-sm font-semibold text-foreground">{t.dashboard.pendingTasksTitle}</h2>
              <Link
                href="/dashboard/assignments"
                className="flex items-center gap-1 text-xs text-primary hover:underline"
              >
                {t.common.viewAll} <ArrowRight className="size-3" />
              </Link>
            </div>

            {pendingAssignments.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
                <ClipboardList className="mb-2 size-8 opacity-40" />
                <p className="text-sm">{t.dashboard.allCaughtUp}</p>
              </div>
            ) : (
              <div className="divide-y divide-border">
                {pendingAssignments.map((a) => (
                  <TaskRow
                    key={a.id}
                    id={a.id}
                    title={a.title}
                    className={a.className}
                    dueDate={a.dueDate}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        <DashboardCalendar events={calendarEvents} />
      </div>

      {/* Teacher extra: class overview */}
      {isTeacher && (
        <div>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-semibold text-foreground">{t.dashboard.yourClasses}</h2>
            <Link href="/dashboard/classes" className="flex items-center gap-1 text-xs text-primary hover:underline">
              {t.dashboard.manageAll} <ArrowRight className="size-3" />
            </Link>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {classes.slice(0, 3).map((c) => (
              <Link
                key={c.id}
                href={`/dashboard/classes/${c.id}`}
                className="rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all hover:-translate-y-0.5 group"
              >
                <p className="font-medium text-foreground group-hover:text-primary transition-colors text-sm">{c.name}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.studentCount} {t.dashboard.students} · {c.topicCount} {t.dashboard.topics}</p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
