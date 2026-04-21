"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, Mail, BarChart3, CheckCircle, AlertCircle } from "lucide-react";
import { useUser } from "@/context/UserContext";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { cn, getInitials } from "@/lib/utils";

// ─── Data ─────────────────────────────────────────────────────────────────────

const STUDENTS = [
  { id: "s1", name: "Alex Johnson",  email: "alex@marhub.edu",  classCount: 3, submittedCount: 4, pendingCount: 1, avgGrade: 87, status: "active"  as const },
  { id: "s2", name: "María García",  email: "maria@marhub.edu", classCount: 4, submittedCount: 5, pendingCount: 0, avgGrade: 92, status: "active"  as const },
  { id: "s3", name: "Kevin Liu",     email: "kevin@marhub.edu", classCount: 2, submittedCount: 2, pendingCount: 2, avgGrade: 74, status: "at-risk" as const },
  { id: "s4", name: "Priya Patel",   email: "priya@marhub.edu", classCount: 3, submittedCount: 3, pendingCount: 1, avgGrade: 95, status: "active"  as const },
  { id: "s5", name: "Tom Williams",  email: "tom@marhub.edu",   classCount: 2, submittedCount: 1, pendingCount: 3, avgGrade: 61, status: "at-risk" as const },
  { id: "s6", name: "Sara Kim",      email: "sara@marhub.edu",  classCount: 3, submittedCount: 5, pendingCount: 0, avgGrade: 89, status: "active"  as const },
];

const STATUS_COLOR: Record<string, string> = {
  active:    "bg-success/10 text-success",
  "at-risk": "bg-destructive/10 text-destructive",
};

type Filter = "all" | "active" | "at-risk";

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function StudentsPage() {
  const { user } = useUser();
  const { language } = useLanguage();
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    if (user && user.role !== "teacher") {
      router.replace("/dashboard");
    }
  }, [user, router]);

  if (user?.role !== "teacher") return null;

  // i18n strings
  const s = {
    title:        language === "es" ? "Estudiantes"                                     : "Students",
    subtitle:     language === "es" ? "Monitorea el progreso y la participación de tus estudiantes" : "Monitor your students' progress and engagement",
    messageAll:   language === "es" ? "Enviar mensaje a todos"                          : "Message all",
    statTotal:    language === "es" ? "Estudiantes"                                     : "Total students",
    statActive:   language === "es" ? "Activos"                                         : "Active",
    statAtRisk:   language === "es" ? "En riesgo"                                       : "At risk",
    statAvg:      language === "es" ? "Promedio"                                        : "Avg. grade",
    searchPh:     language === "es" ? "Buscar estudiantes…"                             : "Search students…",
    filterAll:    language === "es" ? "Todos"                                           : "All",
    filterActive: language === "es" ? "Activos"                                         : "Active",
    filterAtRisk: language === "es" ? "En riesgo"                                       : "At risk",
    colStudent:   language === "es" ? "Estudiante"                                      : "Student",
    colSubmitted: language === "es" ? "Entregadas"                                      : "Submitted",
    colPending:   language === "es" ? "Pendientes"                                      : "Pending",
    colAvg:       language === "es" ? "Promedio"                                        : "Avg. Grade",
    colStatus:    language === "es" ? "Estado"                                          : "Status",
    doneLabel:    language === "es" ? "hechas"                                          : "done",
    leftLabel:    language === "es" ? "por hacer"                                       : "left",
    avgLabel:     language === "es" ? "media"                                           : "avg",
    active:       language === "es" ? "Activo"                                          : "Active",
    atRisk:       language === "es" ? "En riesgo"                                       : "At risk",
    empty:        language === "es" ? "No se encontraron estudiantes"                   : "No students found",
  };

  const filtered = STUDENTS.filter((st) => {
    const matchSearch =
      st.name.toLowerCase().includes(search.toLowerCase()) ||
      st.email.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === "all" ? true : st.status === filter;
    return matchSearch && matchFilter;
  });

  const atRiskCount = STUDENTS.filter((x) => x.status === "at-risk").length;
  const avgAll = Math.round(STUDENTS.reduce((a, x) => a + x.avgGrade, 0) / STUDENTS.length);

  const filterLabels: Record<Filter, string> = {
    all:       s.filterAll,
    active:    s.filterActive,
    "at-risk": s.filterAtRisk,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">{s.title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{s.subtitle}</p>
        </div>
        <Button variant="secondary" className="gap-2">
          <Mail className="size-4" />
          {s.messageAll}
        </Button>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[
          { label: s.statTotal,  value: STUDENTS.length,                                   icon: BarChart3,   color: "text-foreground" },
          { label: s.statActive, value: STUDENTS.filter(x => x.status === "active").length, icon: CheckCircle, color: "text-success" },
          { label: s.statAtRisk, value: atRiskCount,                                       icon: AlertCircle, color: "text-destructive" },
          { label: s.statAvg,    value: `${avgAll}%`,                                      icon: BarChart3,   color: "text-primary" },
        ].map((stat) => (
          <div key={stat.label} className="flex items-center gap-3 rounded-xl border border-border bg-card p-4">
            <div className="flex size-9 items-center justify-center rounded-lg bg-secondary">
              <stat.icon className={cn("size-4", stat.color)} />
            </div>
            <div>
              <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Search + filter */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input
            type="text"
            placeholder={s.searchPh}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="h-9 w-full rounded-lg border border-border bg-card pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <div className="flex gap-1 rounded-lg border border-border bg-card p-1">
          {(["all", "active", "at-risk"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "rounded-md px-3 py-1.5 text-xs font-medium transition-all",
                filter === f
                  ? "bg-primary text-white shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {filterLabels[f]}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 border-b border-border px-5 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <span>{s.colStudent}</span>
          <span className="hidden sm:block text-center">{s.colSubmitted}</span>
          <span className="hidden sm:block text-center">{s.colPending}</span>
          <span className="text-center">{s.colAvg}</span>
          <span>{s.colStatus}</span>
        </div>

        <div className="divide-y divide-border">
          {filtered.map((st) => (
            <div
              key={st.id}
              className="grid grid-cols-[1fr_auto_auto_auto_auto] gap-4 items-center px-5 py-4 transition-colors hover:bg-secondary/30"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-semibold",
                  st.status === "at-risk"
                    ? "bg-destructive/10 text-destructive"
                    : "bg-primary/10 text-primary"
                )}>
                  {getInitials(st.name)}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{st.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{st.email}</p>
                </div>
              </div>

              <div className="hidden sm:flex flex-col items-center">
                <p className="text-sm font-semibold text-success">{st.submittedCount}</p>
                <p className="text-[10px] text-muted-foreground">{s.doneLabel}</p>
              </div>

              <div className="hidden sm:flex flex-col items-center">
                <p className={cn("text-sm font-semibold", st.pendingCount > 0 ? "text-warning" : "text-muted-foreground")}>
                  {st.pendingCount}
                </p>
                <p className="text-[10px] text-muted-foreground">{s.leftLabel}</p>
              </div>

              <div className="flex flex-col items-center">
                <p className={cn(
                  "text-sm font-bold",
                  st.avgGrade >= 90 ? "text-success" :
                  st.avgGrade >= 75 ? "text-foreground" : "text-destructive"
                )}>
                  {st.avgGrade}%
                </p>
                <p className="text-[10px] text-muted-foreground">{s.avgLabel}</p>
              </div>

              <div>
                <Badge
                  className={cn("text-[10px]", STATUS_COLOR[st.status])}
                  variant="secondary"
                >
                  {st.status === "at-risk" ? s.atRisk : s.active}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border py-16">
          <BarChart3 className="mb-3 size-10 text-muted-foreground/40" />
          <p className="text-sm text-muted-foreground">{s.empty}</p>
        </div>
      )}
    </div>
  );
}
