"use client";

import Link from "next/link";
import {
  BookOpen, ClipboardList, Calendar, MessageCircle, Users, BarChart3,
  Check, Play, FileText, Clock, Upload, Star, CheckCircle2,
  GraduationCap, PenSquare, FolderKanban,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useScrolled } from "@/lib/hooks/useScrolled";
import { cn } from "@/lib/utils";

// ─── FEATURES ─────────────────────────────────────────────────────────────────

export function Features() {
  const { t } = useLanguage();

  const FEATURES = [
    { icon: BookOpen,      title: t.landing.classesFeatureTitle,  description: t.landing.classesFeatureDesc,  color: "text-violet-400",  bg: "bg-violet-500/10" },
    { icon: ClipboardList, title: t.landing.assignFeatureTitle,   description: t.landing.assignFeatureDesc,   color: "text-blue-400",    bg: "bg-blue-500/10" },
    { icon: Calendar,      title: t.landing.calendarFeatureTitle, description: t.landing.calendarFeatureDesc, color: "text-emerald-400", bg: "bg-emerald-500/10" },
    { icon: MessageCircle, title: t.landing.chatFeatureTitle,     description: t.landing.chatFeatureDesc,     color: "text-pink-400",    bg: "bg-pink-500/10" },
    { icon: Users,         title: t.landing.rolesFeatureTitle,    description: t.landing.rolesFeatureDesc,    color: "text-amber-400",   bg: "bg-amber-500/10" },
    { icon: BarChart3,     title: t.landing.progressFeatureTitle, description: t.landing.progressFeatureDesc, color: "text-cyan-400",    bg: "bg-cyan-500/10" },
  ];

  return (
    <section id="features" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">{t.landing.featuresEyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.landing.featuresTitle}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.landing.featuresSubtitle}</p>
        </div>
        <div className="mx-auto mt-14 grid max-w-5xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.title} className="group rounded-xl border border-border bg-card p-6 transition-all duration-200 hover:border-primary/40 hover:bg-card/60 hover:-translate-y-0.5">
              <div className={`mb-4 inline-flex size-11 items-center justify-center rounded-xl ${f.bg}`}>
                <f.icon className={`size-5 ${f.color}`} />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{f.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CLASSES SYSTEM ───────────────────────────────────────────────────────────

export function ClassesSection() {
  const { t, language } = useLanguage();
  const classesPhrase = language === "es" ? "Tus Clases" : "Your Classes";
  const topicsPhrase  = language === "es" ? "Temas"      : "Topics";

  // Sample classes used in the mock
  const SAMPLE = [
    { name: "Web Development",   teacher: "Dr. Sarah Miller",  topics: 8,  color: "bg-violet-500/15  text-violet-400  border-violet-500/25" },
    { name: "Data Structures",   teacher: "Prof. James Chen",  topics: 6,  color: "bg-blue-500/15    text-blue-400    border-blue-500/25" },
    { name: "UI/UX Design",      teacher: "Ms. Emma Wilson",   topics: 5,  color: "bg-pink-500/15    text-pink-400    border-pink-500/25" },
    { name: "Python Programming",teacher: "Dr. Michael Brown", topics: 10, color: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25" },
  ];

  return (
    <section id="for-students" className="border-t border-border/60 bg-card/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">{t.landing.classesEyebrow}</p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.landing.classesTitle}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.landing.classesSubtitle}</p>

            <ul className="mt-8 space-y-3">
              {[t.landing.classesBullet1, t.landing.classesBullet2, t.landing.classesBullet3].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/15">
                    <Check className="size-3 text-primary" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-foreground/90">{b}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual: classes grid mock */}
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 via-violet-500/5 to-transparent rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-border bg-card p-5 shadow-xl shadow-black/30">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-sm font-semibold">{classesPhrase}</h3>
                  <p className="text-xs text-muted-foreground">4 {language === "es" ? "clases activas" : "active classes"}</p>
                </div>
                <div className="size-8 rounded-lg bg-secondary flex items-center justify-center">
                  <GraduationCap className="size-4 text-muted-foreground" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {SAMPLE.map((c) => (
                  <div key={c.name} className={cn("rounded-xl border p-3.5", c.color)}>
                    <h4 className="text-sm font-semibold text-foreground mb-1">{c.name}</h4>
                    <p className="text-[11px] text-muted-foreground mb-3 truncate">{c.teacher}</p>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <BookOpen className="size-3" />
                      {c.topics} {topicsPhrase.toLowerCase()}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ASSIGNMENTS SYSTEM ───────────────────────────────────────────────────────

export function AssignmentsSection() {
  const { t, language } = useLanguage();

  return (
    <section id="for-teachers" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Visual first on desktop */}
          <div className="relative order-2 lg:order-1">
            <div className="absolute -inset-4 bg-gradient-to-tr from-blue-500/10 via-primary/5 to-transparent rounded-3xl blur-2xl" />
            <div className="relative rounded-2xl border border-border bg-card p-5 shadow-xl shadow-black/30 space-y-3">
              {/* Assignment card mock */}
              <div className="rounded-xl border border-border bg-background/50 p-4">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-0.5">Web Development</p>
                    <h4 className="text-sm font-semibold text-foreground">
                      {language === "es" ? "Página web responsive" : "Responsive Landing Page"}
                    </h4>
                  </div>
                  <span className="shrink-0 inline-flex items-center gap-1 rounded-md bg-destructive/15 px-2 py-0.5 text-[10px] font-medium text-destructive">
                    <Clock className="size-2.5" />
                    {language === "es" ? "2 días" : "2 days"}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                  {language === "es"
                    ? "Construye una página web responsive aplicando HTML semántico, Flexbox y Grid…"
                    : "Build a responsive landing page using semantic HTML, Flexbox, and Grid…"}
                </p>
                <div className="flex items-center gap-3 text-[10px] text-muted-foreground">
                  <span className="flex items-center gap-1"><Calendar className="size-2.5" /> Apr 20</span>
                  <span className="flex items-center gap-1"><Star className="size-2.5" /> /100</span>
                </div>
              </div>

              {/* Submission card mock */}
              <div className="rounded-xl border border-success/30 bg-success/5 p-4">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-success/20">
                    <CheckCircle2 className="size-4 text-success" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground">
                      {language === "es" ? "Entrega recibida" : "Submission received"}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {language === "es" ? "Esperando revisión" : "Awaiting review"}
                    </p>
                  </div>
                </div>
                <div className="rounded-lg border border-border bg-background/50 px-3 py-2 text-[11px] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <FileText className="size-3" />
                    landing-page.zip
                  </span>
                </div>
              </div>

              {/* Grade card mock */}
              <div className="rounded-xl border border-border bg-background/50 p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {language === "es" ? "Calificación del profesor" : "Teacher's grade"}
                  </p>
                  <span className="text-lg font-bold text-success">92/100</span>
                </div>
                <p className="text-xs text-foreground/80 italic leading-relaxed border-l-2 border-primary/40 pl-3">
                  {language === "es"
                    ? "Excelente trabajo con el diseño responsive. Añade más comentarios al código para la próxima entrega."
                    : "Excellent work on the responsive design. Add more code comments for the next submission."}
                </p>
              </div>
            </div>
          </div>

          {/* Text */}
          <div className="order-1 lg:order-2">
            <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">{t.landing.assignmentsEyebrow}</p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.landing.assignmentsTitle}</h2>
            <p className="mt-4 text-lg text-muted-foreground">{t.landing.assignmentsSubtitle}</p>

            <ul className="mt-8 space-y-3">
              {[t.landing.assignmentsBullet1, t.landing.assignmentsBullet2, t.landing.assignmentsBullet3].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <div className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-md bg-primary/15">
                    <Check className="size-3 text-primary" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-foreground/90">{b}</span>
                </li>
              ))}
            </ul>

            {/* Role badges */}
            <div className="mt-8 flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 rounded-lg border border-primary/30 bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
                <GraduationCap className="size-3.5" />
                {language === "es" ? "Estudiantes entregan" : "Students submit"}
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3 py-2 text-xs font-medium text-violet-400">
                <PenSquare className="size-3.5" />
                {language === "es" ? "Profesores califican" : "Teachers grade"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── DASHBOARD PREVIEW ────────────────────────────────────────────────────────

export function DashboardPreview() {
  const { t, language } = useLanguage();

  return (
    <section className="border-y border-border/60 bg-card/30 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">{t.landing.dashboardEyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.landing.dashboardTitle}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.landing.dashboardSubtitle}</p>
        </div>

        {/* Mock dashboard, larger */}
        <div className="mx-auto mt-14 max-w-5xl">
          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-br from-primary/10 via-violet-500/5 to-blue-500/5 rounded-3xl blur-3xl" />
            <div className="relative rounded-2xl border border-border/60 bg-card shadow-2xl shadow-black/40 overflow-hidden">
              <div className="flex items-center gap-2 border-b border-border/60 bg-secondary/50 px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="size-3 rounded-full bg-destructive/60" />
                  <div className="size-3 rounded-full bg-warning/60" />
                  <div className="size-3 rounded-full bg-success/60" />
                </div>
                <span className="text-xs text-muted-foreground ml-2">MarHub — Dashboard</span>
              </div>

              <div className="flex">
                {/* Mini sidebar */}
                <div className="hidden sm:flex w-44 shrink-0 flex-col border-r border-border p-3 gap-1">
                  <div className="flex items-center gap-2 p-2 mb-2">
                    <div className="size-6 rounded-md bg-primary flex items-center justify-center">
                      <GraduationCap className="size-3 text-white" />
                    </div>
                    <span className="text-sm font-semibold">MarHub</span>
                  </div>
                  {[
                    { icon: "bg-primary",          label: t.sidebar.inicio,       active: true },
                    { icon: "bg-muted-foreground", label: t.sidebar.classes,      active: false },
                    { icon: "bg-muted-foreground", label: t.sidebar.assignments,  active: false },
                    { icon: "bg-muted-foreground", label: t.sidebar.chat,         active: false },
                    { icon: "bg-muted-foreground", label: t.sidebar.organization, active: false },
                  ].map((l, i) => (
                    <div key={i} className={cn("flex items-center gap-2 rounded-md px-2 py-1.5 text-xs", l.active ? "bg-primary/10 text-primary" : "text-muted-foreground")}>
                      <div className={cn("size-2 rounded-full", l.icon)} />
                      {l.label}
                    </div>
                  ))}
                </div>

                {/* Main content */}
                <div className="flex-1 p-5 bg-background">
                  <div className="mb-4">
                    <h3 className="text-lg font-bold">
                      {language === "es" ? "Bienvenido de nuevo, Alex 👋" : "Welcome back, Alex 👋"}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {language === "es" ? "Tienes 4 tareas pendientes este mes." : "You have 4 pending tasks this month."}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 mb-4">
                    {[
                      { value: "6", label: t.dashboard.enrolledClasses,   color: "text-primary" },
                      { value: "4", label: t.dashboard.pendingTasks,      color: "text-warning" },
                      { value: "2", label: t.dashboard.upcomingDeadlines, color: "text-destructive" },
                    ].map((s, i) => (
                      <div key={i} className="rounded-lg border border-border bg-card p-3">
                        <p className={cn("text-xl font-bold", s.color)}>{s.value}</p>
                        <p className="text-[10px] text-muted-foreground truncate">{s.label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {/* Tasks */}
                    <div className="rounded-lg border border-border bg-card p-3">
                      <p className="text-xs font-semibold mb-2">{t.dashboard.pendingTasksTitle}</p>
                      <div className="space-y-1.5">
                        {[true, true, false, false].map((urgent, i) => (
                          <div key={i} className="flex items-center gap-2">
                            <div className={cn("size-2 rounded-full", urgent ? "bg-destructive" : "bg-muted-foreground/60")} />
                            <div className="h-2 flex-1 rounded bg-secondary" />
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Calendar mini */}
                    <div className="rounded-lg border border-border bg-card p-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-xs font-semibold">{language === "es" ? "Abril" : "April"}</p>
                      </div>
                      <div className="grid grid-cols-7 gap-0.5">
                        {Array.from({ length: 21 }, (_, i) => {
                          const urgent = [3, 11].includes(i);
                          const normal = [7, 17].includes(i);
                          const today = i === 13;
                          return (
                            <div key={i} className={cn(
                              "aspect-square rounded flex items-center justify-center text-[8px] relative",
                              today ? "bg-primary/15 text-primary font-bold" : "text-muted-foreground"
                            )}>
                              {i + 1}
                              {(urgent || normal) && (
                                <span className={cn("absolute bottom-0 size-1 rounded-full", urgent ? "bg-destructive" : "bg-primary/70")} />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────

export function HowItWorks() {
  const { t } = useLanguage();

  const STEPS = [
    { step: "01", title: t.landing.step1Title, description: t.landing.step1Desc },
    { step: "02", title: t.landing.step2Title, description: t.landing.step2Desc },
    { step: "03", title: t.landing.step3Title, description: t.landing.step3Desc },
  ];

  return (
    <section id="how-it-works" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold tracking-widest text-primary uppercase">{t.landing.howItWorksEyebrow}</p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{t.landing.howItWorksTitle}</h2>
          <p className="mt-4 text-lg text-muted-foreground">{t.landing.howItWorksSubtitle}</p>
        </div>

        <div className="mx-auto mt-14 max-w-5xl grid gap-6 md:grid-cols-3">
          {STEPS.map((item) => (
            <div key={item.step} className="relative rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:-translate-y-0.5">
              <div className="mb-4 flex size-10 items-center justify-center rounded-full border border-primary/40 bg-primary/10 text-sm font-bold text-primary">
                {item.step}
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{item.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

export function Footer() {
  const { t } = useLanguage();
  const scrolled = useScrolled(24);
  return (
    <footer className="border-t border-border/60 bg-background py-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center justify-between gap-6 md:flex-row">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex size-7 items-center justify-center rounded-lg bg-primary">
            <GraduationCap className="size-4 text-white" />
          </div>
          <span className="font-semibold">MarHub</span>
        </Link>
        <div
          className={cn(
            "flex flex-wrap justify-center gap-6 text-sm text-muted-foreground transition-all duration-300 ease-out",
            scrolled
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-2 pointer-events-none"
          )}
          aria-hidden={!scrolled}
        >
          <a href="#features" className="hover:text-foreground transition-colors">{t.landing.navFeatures}</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors">{t.landing.navHowItWorks}</a>
          <a href="#for-teachers" className="hover:text-foreground transition-colors">{t.landing.navForTeachers}</a>
          <a href="#for-students" className="hover:text-foreground transition-colors">{t.landing.navForStudents}</a>
        </div>
      </div>
    </footer>
  );
}
