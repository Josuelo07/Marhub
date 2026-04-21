"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { CalendarEvent } from "@/types";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

interface DashboardCalendarProps {
  events: CalendarEvent[];
}

export function DashboardCalendar({ events }: DashboardCalendarProps) {
  const today = new Date();
  const [year, setYear]   = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [tooltip, setTooltip] = useState<{ day: number; x: number; y: number } | null>(null);

  // Build event map: "YYYY-MM-DD" → CalendarEvent[]
  const eventMap = new Map<string, CalendarEvent[]>();
  events.forEach((ev) => {
    const list = eventMap.get(ev.date) ?? [];
    list.push(ev);
    eventMap.set(ev.date, list);
  });

  function navigate(dir: -1 | 1) {
    let m = month + dir;
    let y = year;
    if (m > 11) { m = 0; y++; }
    if (m < 0)  { m = 11; y--; }
    setMonth(m);
    setYear(y);
    setTooltip(null);
  }

  // Build calendar grid
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const prevMonthDays = new Date(year, month, 0).getDate();

  const cells: Array<{ day: number; currentMonth: boolean; dateStr: string }> = [];

  // Previous month filler
  for (let i = firstDay - 1; i >= 0; i--) {
    const d = prevMonthDays - i;
    const m = month === 0 ? 11 : month - 1;
    const y = month === 0 ? year - 1 : year;
    cells.push({ day: d, currentMonth: false, dateStr: `${y}-${String(m + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}` });
  }

  // Current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({
      day: d,
      currentMonth: true,
      dateStr: `${year}-${String(month + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}`,
    });
  }

  // Next month filler
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    const m = month === 11 ? 0 : month + 1;
    const y = month === 11 ? year + 1 : year;
    cells.push({ day: d, currentMonth: false, dateStr: `${y}-${String(m + 1).padStart(2,"0")}-${String(d).padStart(2,"0")}` });
  }

  const todayStr = `${today.getFullYear()}-${String(today.getMonth()+1).padStart(2,"0")}-${String(today.getDate()).padStart(2,"0")}`;

  const tooltipEvents = tooltip
    ? eventMap.get(cells.find((c) => c.currentMonth && c.day === tooltip.day)?.dateStr ?? "") ?? []
    : [];

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-5 py-4">
        <h2 className="text-sm font-semibold text-foreground">
          {MONTHS[month]} {year}
        </h2>
        <div className="flex gap-1">
          <button
            onClick={() => navigate(-1)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            onClick={() => navigate(1)}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
      </div>

      {/* Weekday labels */}
      <div className="grid grid-cols-7 border-b border-border">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-2 text-center text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 p-2 gap-0.5">
        {cells.map((cell, idx) => {
          const evs = eventMap.get(cell.dateStr) ?? [];
          const isToday = cell.dateStr === todayStr && cell.currentMonth;
          const hasUrgent = evs.some((e) => e.urgent);
          const hasNormal = evs.some((e) => !e.urgent);

          return (
            <div
              key={idx}
              className={cn(
                "relative flex flex-col items-center rounded-lg p-1 min-h-[40px] cursor-default transition-colors group",
                cell.currentMonth ? "hover:bg-secondary" : "opacity-30",
                isToday && "bg-primary/15 ring-1 ring-primary/40"
              )}
              onMouseEnter={() => evs.length > 0 && cell.currentMonth && setTooltip({ day: cell.day, x: 0, y: 0 })}
              onMouseLeave={() => setTooltip(null)}
            >
              <span className={cn(
                "text-xs font-medium leading-none",
                isToday ? "text-primary font-bold" : cell.currentMonth ? "text-foreground" : "text-muted-foreground"
              )}>
                {cell.day}
              </span>

              {/* Event dots */}
              {cell.currentMonth && evs.length > 0 && (
                <div className="flex gap-0.5 mt-1">
                  {hasUrgent && (
                    <span className="size-1.5 rounded-full bg-destructive" />
                  )}
                  {hasNormal && (
                    <span className="size-1.5 rounded-full bg-primary/70" />
                  )}
                </div>
              )}

              {/* Tooltip */}
              {tooltip?.day === cell.day && cell.currentMonth && tooltipEvents.length > 0 && (
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-20 w-48 rounded-xl border border-border bg-card shadow-xl shadow-black/30 p-3 animate-fade-in pointer-events-none">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground mb-2">
                    {MONTHS[month]} {cell.day}
                  </p>
                  <div className="space-y-1.5">
                    {tooltipEvents.map((ev) => (
                      <div key={ev.assignmentId} className="flex items-start gap-2">
                        <span className={cn("mt-1 size-1.5 rounded-full shrink-0", ev.urgent ? "bg-destructive" : "bg-primary/70")} />
                        <div>
                          <p className="text-xs font-medium text-foreground leading-tight">{ev.title}</p>
                          <p className="text-[10px] text-muted-foreground">{ev.className}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Arrow */}
                  <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 size-3 rotate-45 border-b border-r border-border bg-card" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 border-t border-border px-5 py-3">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-destructive" />
          Urgent (≤3 days)
        </div>
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="size-2 rounded-full bg-primary/70" />
          Upcoming
        </div>
      </div>
    </div>
  );
}
