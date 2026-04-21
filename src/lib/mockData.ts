import { ClassItem, Topic, Assignment, CalendarEvent } from "@/types";

// ─── Classes ──────────────────────────────────────────────────────────────────

export const MOCK_CLASSES: ClassItem[] = [
  {
    id: "web-dev-101",
    name: "Web Development 101",
    teacherId: "t1",
    teacherName: "Dr. Sarah Miller",
    description: "Learn the fundamentals of HTML, CSS, and JavaScript",
    color: "violet",
    studentCount: 32,
    topicCount: 8,
    createdAt: "2026-02-01",
  },
  {
    id: "data-structures",
    name: "Data Structures",
    teacherId: "t2",
    teacherName: "Prof. James Chen",
    description: "Master arrays, linked lists, trees, and graphs",
    color: "blue",
    studentCount: 28,
    topicCount: 6,
    createdAt: "2026-02-01",
  },
  {
    id: "ui-design",
    name: "UI/UX Design",
    teacherId: "t3",
    teacherName: "Ms. Emma Wilson",
    description: "Design beautiful and user-friendly interfaces",
    color: "pink",
    studentCount: 24,
    topicCount: 5,
    createdAt: "2026-02-01",
  },
  {
    id: "python-basics",
    name: "Python Programming",
    teacherId: "t4",
    teacherName: "Dr. Michael Brown",
    description: "Introduction to Python and programming concepts",
    color: "emerald",
    studentCount: 45,
    topicCount: 10,
    createdAt: "2026-02-01",
  },
  {
    id: "database-design",
    name: "Database Design",
    teacherId: "t5",
    teacherName: "Prof. Lisa Park",
    description: "Learn SQL and database management systems",
    color: "amber",
    studentCount: 30,
    topicCount: 7,
    createdAt: "2026-02-01",
  },
  {
    id: "algorithms",
    name: "Algorithms",
    teacherId: "t2",
    teacherName: "Prof. James Chen",
    description: "Algorithm design, complexity, and problem solving",
    color: "cyan",
    studentCount: 26,
    topicCount: 9,
    createdAt: "2026-02-01",
  },
];

// ─── Topics ───────────────────────────────────────────────────────────────────

export const MOCK_TOPICS: Record<string, Topic[]> = {
  "web-dev-101": [
    { id: "html-basics", classId: "web-dev-101", title: "HTML Basics", content: "Learn the building blocks: elements, tags, attributes, semantic HTML5.", type: "lesson", duration: "15 min", order: 1 },
    { id: "css-fundamentals", classId: "web-dev-101", title: "CSS Fundamentals", content: "Selectors, box model, colors, typography, and the cascade.", type: "lesson", duration: "20 min", order: 2 },
    { id: "flexbox", classId: "web-dev-101", title: "Flexbox Layout", content: "Create flexible one-dimensional layouts using Flexbox.", type: "video", duration: "18 min", order: 3 },
    { id: "css-grid", classId: "web-dev-101", title: "CSS Grid", content: "Master two-dimensional layouts with CSS Grid.", type: "lesson", duration: "25 min", order: 4 },
    { id: "js-intro", classId: "web-dev-101", title: "JavaScript Introduction", content: "Variables, data types, functions, and control flow.", type: "lesson", duration: "30 min", order: 5, assignmentId: "a1" },
    { id: "dom", classId: "web-dev-101", title: "DOM Manipulation", content: "Selecting elements, event listeners, dynamic content.", type: "lesson", duration: "35 min", order: 6 },
    { id: "responsive", classId: "web-dev-101", title: "Responsive Design", content: "Media queries, mobile-first, viewport meta tag.", type: "lesson", duration: "20 min", order: 7, assignmentId: "a2" },
    { id: "project", classId: "web-dev-101", title: "Final Project", content: "Build a complete responsive website applying all concepts.", type: "document", duration: "N/A", order: 8 },
  ],
  "data-structures": [
    { id: "arrays-ds", classId: "data-structures", title: "Arrays & Strings", content: "Static vs dynamic arrays, time complexity, common operations.", type: "lesson", duration: "20 min", order: 1 },
    { id: "linked-lists", classId: "data-structures", title: "Linked Lists", content: "Singly and doubly linked lists, insertion, deletion, traversal.", type: "lesson", duration: "25 min", order: 2, assignmentId: "a3" },
    { id: "stacks-queues", classId: "data-structures", title: "Stacks & Queues", content: "LIFO/FIFO structures, use cases, implementations.", type: "lesson", duration: "20 min", order: 3 },
    { id: "trees-ds", classId: "data-structures", title: "Trees & BST", content: "Binary trees, BST operations, tree traversal algorithms.", type: "video", duration: "30 min", order: 4, assignmentId: "a4" },
    { id: "graphs", classId: "data-structures", title: "Graphs", content: "Directed/undirected, BFS, DFS, adjacency matrix/list.", type: "lesson", duration: "35 min", order: 5 },
    { id: "hash-tables", classId: "data-structures", title: "Hash Tables", content: "Hashing, collisions, open addressing, chaining.", type: "lesson", duration: "25 min", order: 6 },
  ],
  "ui-design": [
    { id: "design-principles", classId: "ui-design", title: "Design Principles", content: "Contrast, alignment, repetition, proximity (CARP).", type: "lesson", duration: "15 min", order: 1 },
    { id: "typography", classId: "ui-design", title: "Typography", content: "Font pairing, hierarchy, readability, line height.", type: "lesson", duration: "20 min", order: 2 },
    { id: "color-theory", classId: "ui-design", title: "Color Theory", content: "Color wheels, palettes, accessibility contrast ratios.", type: "lesson", duration: "20 min", order: 3, assignmentId: "a5" },
    { id: "wireframing", classId: "ui-design", title: "Wireframing", content: "Low-fidelity wireframes, user flows, layout grids.", type: "document", duration: "25 min", order: 4 },
    { id: "prototyping", classId: "ui-design", title: "Prototyping", content: "Interactive prototypes, Figma basics, user testing.", type: "video", duration: "30 min", order: 5 },
  ],
};

// Default topics for classes without explicit data
export const DEFAULT_TOPICS: Topic[] = [
  { id: "intro", classId: "", title: "Introduction", content: "Course overview, objectives, and expectations.", type: "lesson", duration: "10 min", order: 1 },
  { id: "fundamentals", classId: "", title: "Core Concepts", content: "Foundational principles and key ideas.", type: "lesson", duration: "25 min", order: 2 },
  { id: "practice", classId: "", title: "Practice Exercises", content: "Hands-on exercises to reinforce learning.", type: "lesson", duration: "30 min", order: 3 },
  { id: "assessment", classId: "", title: "Module Assessment", content: "Quiz and project to evaluate understanding.", type: "document", duration: "N/A", order: 4 },
];

// ─── Assignments ──────────────────────────────────────────────────────────────

export const MOCK_ASSIGNMENTS: Assignment[] = [
  {
    id: "a1",
    classId: "web-dev-101",
    className: "Web Development 101",
    topicId: "js-intro",
    title: "Responsive Landing Page",
    description: "Build a fully responsive landing page for a fictional product using HTML, CSS, and JavaScript. Must include a navbar, hero section, features section, and footer. The page must be mobile-first and use CSS Grid or Flexbox for layout.",
    dueDate: "2026-04-20",
    maxGrade: 100,
    teacherComments: "Focus on semantic HTML and clean, maintainable CSS. Submit your GitHub repository link.",
  },
  {
    id: "a2",
    classId: "web-dev-101",
    className: "Web Development 101",
    topicId: "responsive",
    title: "Portfolio Website",
    description: "Create your personal developer portfolio. Include an about section, skills, projects, and contact form. Apply all responsive design techniques covered in class.",
    dueDate: "2026-04-30",
    maxGrade: 100,
    teacherComments: "Make it your own — this will be something you can show to employers.",
  },
  {
    id: "a3",
    classId: "data-structures",
    className: "Data Structures",
    topicId: "linked-lists",
    title: "Linked List Implementation",
    description: "Implement a doubly linked list in Python or JavaScript. Your implementation must include: insert at head/tail, delete by value, search, reverse, and detect a cycle. Include unit tests for each method.",
    dueDate: "2026-04-22",
    maxGrade: 100,
    teacherComments: "Pay special attention to edge cases: empty list, single node, and duplicate values.",
  },
  {
    id: "a4",
    classId: "data-structures",
    className: "Data Structures",
    topicId: "trees-ds",
    title: "Binary Search Tree",
    description: "Implement a BST with insert, search, delete, and all three traversal methods (inorder, preorder, postorder). Bonus: implement balance checking.",
    dueDate: "2026-04-28",
    maxGrade: 100,
    teacherComments: "Include time complexity analysis for each operation in your README.",
  },
  {
    id: "a5",
    classId: "ui-design",
    className: "UI/UX Design",
    topicId: "color-theory",
    title: "Design System Colors",
    description: "Create a complete color system for a SaaS application. Define primary, secondary, neutral, and semantic colors. Ensure all text/background combinations meet WCAG AA accessibility standards.",
    dueDate: "2026-04-25",
    maxGrade: 100,
    teacherComments: "Use Figma for presentation. Export as a PDF with color swatches and hex values.",
  },
];

// ─── Calendar Events ──────────────────────────────────────────────────────────

export function buildCalendarEvents(assignments: Assignment[]): CalendarEvent[] {
  const today = new Date();
  return assignments.map((a) => {
    const due = new Date(a.dueDate);
    const daysLeft = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return {
      date: a.dueDate,
      assignmentId: a.id,
      title: a.title,
      className: a.className,
      urgent: daysLeft <= 3,
    };
  });
}

// ─── Color map ────────────────────────────────────────────────────────────────

export const CLASS_COLORS: Record<string, { bg: string; border: string; dot: string; text: string }> = {
  violet:  { bg: "bg-violet-500/10",  border: "border-violet-500/30",  dot: "bg-violet-500",  text: "text-violet-400" },
  blue:    { bg: "bg-blue-500/10",    border: "border-blue-500/30",    dot: "bg-blue-500",    text: "text-blue-400" },
  pink:    { bg: "bg-pink-500/10",    border: "border-pink-500/30",    dot: "bg-pink-500",    text: "text-pink-400" },
  emerald: { bg: "bg-emerald-500/10", border: "border-emerald-500/30", dot: "bg-emerald-500", text: "text-emerald-400" },
  amber:   { bg: "bg-amber-500/10",   border: "border-amber-500/30",   dot: "bg-amber-500",   text: "text-amber-400" },
  cyan:    { bg: "bg-cyan-500/10",    border: "border-cyan-500/30",    dot: "bg-cyan-500",    text: "text-cyan-400" },
};
