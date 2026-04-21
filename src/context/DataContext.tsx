"use client";

import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { ClassItem, Topic, Assignment, Submission, CalendarEvent } from "@/types";

// ─── Seed data (imported once, then managed in state) ─────────────────────────

import {
  MOCK_CLASSES as SEED_CLASSES,
  MOCK_TOPICS as SEED_TOPICS,
  DEFAULT_TOPICS as SEED_DEFAULT,
  MOCK_ASSIGNMENTS as SEED_ASSIGNMENTS,
  CLASS_COLORS,
} from "@/lib/mockData";

export { CLASS_COLORS };

// ─── Storage key ──────────────────────────────────────────────────────────────

const STORAGE_KEY = "marhub_data";

// ─── Helper: calendar events ──────────────────────────────────────────────────

function buildCalendarEvents(assignments: Assignment[]): CalendarEvent[] {
  const now = new Date();
  return assignments.map((a) => {
    const due = new Date(a.dueDate);
    const daysLeft = Math.ceil((due.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return {
      date: a.dueDate,
      assignmentId: a.id,
      title: a.title,
      className: a.className,
      urgent: daysLeft <= 3,
    };
  });
}

// ─── Context type ─────────────────────────────────────────────────────────────

interface DataContextValue {
  // ── Read ──
  classes: ClassItem[];
  getTopics: (classId: string) => Topic[];
  assignments: Assignment[];
  submissions: Submission[];
  calendarEvents: CalendarEvent[];

  // ── Classes CRUD (teacher) ──
  addClass: (data: Omit<ClassItem, "id" | "createdAt" | "topicCount">) => ClassItem;
  updateClass: (id: string, patch: Partial<ClassItem>) => void;
  deleteClass: (id: string) => void;

  // ── Topics CRUD (teacher) ──
  addTopic: (classId: string, data: Omit<Topic, "id" | "classId" | "order">) => Topic;
  updateTopic: (classId: string, topicId: string, patch: Partial<Topic>) => void;
  deleteTopic: (classId: string, topicId: string) => void;

  // ── Assignments CRUD (teacher) ──
  addAssignment: (data: Omit<Assignment, "id">) => Assignment;
  updateAssignment: (id: string, patch: Partial<Assignment>) => void;
  deleteAssignment: (id: string) => void;

  // ── Submissions (student) ──
  submitAssignment: (assignmentId: string, studentId: string, content?: string, fileName?: string) => Submission;
  getSubmission: (assignmentId: string, studentId: string) => Submission | undefined;
  getSubmissionsForAssignment: (assignmentId: string) => Submission[];

  // ── Grading (teacher) ──
  gradeSubmission: (submissionId: string, grade: number, feedback: string) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

// ─── Saved-state shape ────────────────────────────────────────────────────────

interface SavedState {
  classes: ClassItem[];
  topics: Record<string, Topic[]>;
  assignments: Assignment[];
  submissions: Submission[];
}

function makeDefaultState(): SavedState {
  return {
    classes: [...SEED_CLASSES],
    topics: JSON.parse(JSON.stringify(SEED_TOPICS)) as Record<string, Topic[]>,
    assignments: [...SEED_ASSIGNMENTS],
    submissions: [],
  };
}

// ─── Provider ─────────────────────────────────────────────────────────────────

export function DataProvider({ children }: { children: React.ReactNode }) {
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [topics, setTopics] = useState<Record<string, Topic[]>>({});
  const [assignments, setAssignments] = useState<Assignment[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from sessionStorage on mount
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved: SavedState = JSON.parse(raw);
        setClasses(saved.classes);
        setTopics(saved.topics);
        setAssignments(saved.assignments);
        setSubmissions(saved.submissions);
      } else {
        const def = makeDefaultState();
        setClasses(def.classes);
        setTopics(def.topics);
        setAssignments(def.assignments);
        setSubmissions(def.submissions);
      }
    } catch {
      const def = makeDefaultState();
      setClasses(def.classes);
      setTopics(def.topics);
      setAssignments(def.assignments);
      setSubmissions(def.submissions);
    }
    setLoaded(true);
  }, []);

  // Persist whenever state changes (after initial load)
  useEffect(() => {
    if (!loaded) return;
    try {
      const data: SavedState = { classes, topics, assignments, submissions };
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch { /* ignore */ }
  }, [classes, topics, assignments, submissions, loaded]);

  // ── Helpers ──

  const uid = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

  // ── Classes ──

  const addClass = useCallback((data: Omit<ClassItem, "id" | "createdAt" | "topicCount">): ClassItem => {
    const newClass: ClassItem = {
      ...data,
      id: `class-${uid()}`,
      createdAt: new Date().toISOString().split("T")[0],
      topicCount: 0,
    };
    setClasses((prev) => [newClass, ...prev]);
    return newClass;
  }, []);

  const updateClass = useCallback((id: string, patch: Partial<ClassItem>) => {
    setClasses((prev) => prev.map((c) => (c.id === id ? { ...c, ...patch } : c)));
  }, []);

  const deleteClass = useCallback((id: string) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    setTopics((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setAssignments((prev) => prev.filter((a) => a.classId !== id));
  }, []);

  // ── Topics ──

  const getTopics = useCallback((classId: string): Topic[] => {
    return topics[classId] ?? SEED_DEFAULT.map((t) => ({ ...t, classId }));
  }, [topics]);

  const addTopic = useCallback((classId: string, data: Omit<Topic, "id" | "classId" | "order">): Topic => {
    const existing = topics[classId] ?? [];
    const newTopic: Topic = {
      ...data,
      id: `topic-${uid()}`,
      classId,
      order: existing.length + 1,
    };
    setTopics((prev) => ({
      ...prev,
      [classId]: [...(prev[classId] ?? []), newTopic],
    }));
    // Update class topic count
    setClasses((prev) => prev.map((c) =>
      c.id === classId ? { ...c, topicCount: (topics[classId]?.length ?? 0) + 1 } : c
    ));
    return newTopic;
  }, [topics]);

  const updateTopic = useCallback((classId: string, topicId: string, patch: Partial<Topic>) => {
    setTopics((prev) => ({
      ...prev,
      [classId]: (prev[classId] ?? []).map((t) => (t.id === topicId ? { ...t, ...patch } : t)),
    }));
  }, []);

  const deleteTopic = useCallback((classId: string, topicId: string) => {
    setTopics((prev) => ({
      ...prev,
      [classId]: (prev[classId] ?? []).filter((t) => t.id !== topicId),
    }));
    setClasses((prev) => prev.map((c) =>
      c.id === classId ? { ...c, topicCount: Math.max(0, c.topicCount - 1) } : c
    ));
  }, []);

  // ── Assignments ──

  const addAssignment = useCallback((data: Omit<Assignment, "id">): Assignment => {
    const newAssignment: Assignment = { ...data, id: `assign-${uid()}` };
    setAssignments((prev) => [newAssignment, ...prev]);
    return newAssignment;
  }, []);

  const updateAssignment = useCallback((id: string, patch: Partial<Assignment>) => {
    setAssignments((prev) => prev.map((a) => (a.id === id ? { ...a, ...patch } : a)));
  }, []);

  const deleteAssignment = useCallback((id: string) => {
    setAssignments((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // ── Submissions ──

  const submitAssignment = useCallback((assignmentId: string, studentId: string, content?: string, fileName?: string): Submission => {
    const sub: Submission = {
      id: `sub-${uid()}`,
      assignmentId,
      studentId,
      submittedAt: new Date().toISOString(),
      content,
      fileUrl: fileName,
      status: "submitted",
    };
    setSubmissions((prev) => [...prev, sub]);
    return sub;
  }, []);

  const getSubmission = useCallback((assignmentId: string, studentId: string): Submission | undefined => {
    return submissions.find((s) => s.assignmentId === assignmentId && s.studentId === studentId);
  }, [submissions]);

  const getSubmissionsForAssignment = useCallback((assignmentId: string): Submission[] => {
    return submissions.filter((s) => s.assignmentId === assignmentId);
  }, [submissions]);

  // ── Grading ──

  const gradeSubmission = useCallback((submissionId: string, grade: number, feedback: string) => {
    setSubmissions((prev) => prev.map((s) =>
      s.id === submissionId ? { ...s, grade, feedback, status: "graded" as const } : s
    ));
  }, []);

  // ── Calendar events (derived) ──

  const calendarEvents = buildCalendarEvents(assignments);

  // ── Don't render children until state is loaded ──
  if (!loaded) return null;

  return (
    <DataContext.Provider value={{
      classes,
      getTopics,
      assignments,
      submissions,
      calendarEvents,
      addClass,
      updateClass,
      deleteClass,
      addTopic,
      updateTopic,
      deleteTopic,
      addAssignment,
      updateAssignment,
      deleteAssignment,
      submitAssignment,
      getSubmission,
      getSubmissionsForAssignment,
      gradeSubmission,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error("useData must be used inside <DataProvider>");
  return ctx;
}
