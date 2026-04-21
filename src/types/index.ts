// ─── User & Auth ──────────────────────────────────────────────────────────────

export type UserRole = "student" | "teacher";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

// ─── Classes ──────────────────────────────────────────────────────────────────

export interface ClassItem {
  id: string;
  name: string;
  teacherId: string;
  teacherName: string;
  description: string;
  color: string;          // tailwind bg color key
  studentCount: number;
  topicCount: number;
  createdAt: string;
}

export interface Topic {
  id: string;
  classId: string;
  title: string;
  content: string;
  type: "lesson" | "video" | "document";
  duration: string;
  order: number;
  assignmentId?: string;
}

// ─── Assignments ──────────────────────────────────────────────────────────────

export type AssignmentStatus = "pending" | "submitted" | "graded" | "late";

export interface Assignment {
  id: string;
  classId: string;
  className: string;
  topicId?: string;
  title: string;
  description: string;
  dueDate: string;          // ISO date string
  maxGrade: number;
  teacherComments?: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: string;
  fileUrl?: string;
  content?: string;
  grade?: number;
  feedback?: string;
  status: AssignmentStatus;
}

// ─── Calendar ────────────────────────────────────────────────────────────────

export interface CalendarEvent {
  date: string;   // "YYYY-MM-DD"
  assignmentId: string;
  title: string;
  className: string;
  urgent: boolean; // daysLeft <= 3
}
