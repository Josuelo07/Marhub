"use client";

import { useState } from "react";
import { Search, Send, Phone, Video, MoreHorizontal, Circle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { cn, getInitials } from "@/lib/utils";

// ─── Data ─────────────────────────────────────────────────────────────────────

interface Contact {
  id: string;
  name: string;
  role: "teacher" | "student";
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  color: string;
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  time: string;
  isOwn: boolean;
}

const CONTACTS: Contact[] = [
  { id: "1", name: "Dr. Sarah Miller",  role: "teacher", lastMessage: "Great work on the assignment!", time: "5m",  unread: 2, online: true,  color: "bg-violet-500/20 text-violet-400" },
  { id: "2", name: "Prof. James Chen",  role: "teacher", lastMessage: "Office hours are Tuesdays 2–4pm", time: "30m", unread: 0, online: true,  color: "bg-blue-500/20 text-blue-400" },
  { id: "3", name: "Ms. Emma Wilson",   role: "teacher", lastMessage: "Check the new materials I posted", time: "2h",  unread: 0, online: false, color: "bg-pink-500/20 text-pink-400" },
  { id: "4", name: "Dr. Michael Brown", role: "teacher", lastMessage: "Midterm results have been posted", time: "1d",  unread: 1, online: false, color: "bg-amber-500/20 text-amber-400" },
  { id: "5", name: "Alex Thompson",     role: "student", lastMessage: "Are you going to the study group?", time: "2d",  unread: 0, online: true,  color: "bg-emerald-500/20 text-emerald-400" },
];

const SAMPLE_MESSAGES: Record<string, Message[]> = {
  "1": [
    { id: "1", senderId: "1", content: "Hi! How is the web development project going?", time: "10:30", isOwn: false },
    { id: "2", senderId: "me", content: "It's going well! Almost finished with the responsive layout.", time: "10:32", isOwn: true },
    { id: "3", senderId: "1", content: "Excellent! Make sure to add proper semantic HTML elements.", time: "10:33", isOwn: false },
    { id: "4", senderId: "me", content: "Will do, thanks for the reminder!", time: "10:35", isOwn: true },
    { id: "5", senderId: "1", content: "Great work on the assignment! Your progress has been really impressive this semester.", time: "10:36", isOwn: false },
  ],
  "2": [
    { id: "1", senderId: "2", content: "Don't forget the midterm is next Friday.", time: "Yesterday", isOwn: false },
    { id: "2", senderId: "me", content: "Thanks for the heads up! I've been studying the tree traversal algorithms.", time: "Yesterday", isOwn: true },
    { id: "3", senderId: "2", content: "Office hours are Tuesdays 2–4pm if you need help.", time: "Yesterday", isOwn: false },
  ],
};

// ─── Components ───────────────────────────────────────────────────────────────

function ContactItem({ contact, active, onClick }: {
  contact: Contact;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 px-3 py-3 rounded-lg text-left transition-colors",
        active ? "bg-primary/10" : "hover:bg-secondary"
      )}
    >
      {/* Avatar */}
      <div className="relative shrink-0">
        <div className={cn("flex size-10 items-center justify-center rounded-full text-sm font-semibold", contact.color)}>
          {getInitials(contact.name)}
        </div>
        {contact.online && (
          <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-success border-2 border-card" />
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-medium text-foreground">{contact.name}</p>
          <span className="shrink-0 text-[10px] text-muted-foreground">{contact.time}</span>
        </div>
        <p className="truncate text-xs text-muted-foreground">{contact.lastMessage}</p>
      </div>

      {/* Unread */}
      {contact.unread > 0 && (
        <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-white">
          {contact.unread}
        </span>
      )}
    </button>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function ChatPage() {
  const { language } = useLanguage();
  const [activeId, setActiveId] = useState<string>("1");
  const [search, setSearch] = useState("");
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Record<string, Message[]>>(SAMPLE_MESSAGES);

  const active = CONTACTS.find((c) => c.id === activeId)!;
  const thread = messages[activeId] ?? [];

  const filtered = CONTACTS.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  function sendMessage() {
    const text = input.trim();
    if (!text) return;
    const msg: Message = {
      id: `m-${Date.now()}`,
      senderId: "me",
      content: text,
      time: new Date().toLocaleTimeString(language === "es" ? "es-ES" : "en-US", { hour: "2-digit", minute: "2-digit", hour12: false }),
      isOwn: true,
    };
    setMessages((prev) => ({
      ...prev,
      [activeId]: [...(prev[activeId] ?? []), msg],
    }));
    setInput("");
  }

  const chatTitle    = language === "es" ? "Chat"                                     : "Chat";
  const chatSubtitle = language === "es" ? "Conversa con tus profesores y compañeros" : "Chat with your teachers and classmates";
  const searchPh     = language === "es" ? "Buscar conversaciones…"                   : "Search conversations…";
  const msgPh        = language === "es" ? "Escribe un mensaje…"                      : "Type a message…";
  const emptyMsg     = language === "es" ? "Aún no hay mensajes. ¡Saluda!"            : "No messages yet. Say hello!";
  const onlineLabel  = language === "es" ? "En línea"                                 : "Online";
  const offlineLabel = language === "es" ? "Desconectado"                             : "Offline";

  return (
    <div className="animate-fade-in">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground">{chatTitle}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{chatSubtitle}</p>
      </div>

      <div className="flex h-[calc(100vh-13rem)] overflow-hidden rounded-xl border border-border bg-card">

        {/* ── Contacts sidebar ── */}
        <div className="flex w-72 shrink-0 flex-col border-r border-border">
          {/* Search */}
          <div className="p-3 border-b border-border">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
              <input
                type="text"
                placeholder={searchPh}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-8 w-full rounded-lg border border-border bg-background pl-8 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-2 space-y-0.5">
            {filtered.map((c) => (
              <ContactItem
                key={c.id}
                contact={c}
                active={c.id === activeId}
                onClick={() => setActiveId(c.id)}
              />
            ))}
          </div>
        </div>

        {/* ── Chat area ── */}
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-5 py-3">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className={cn("flex size-9 items-center justify-center rounded-full text-sm font-semibold", active.color)}>
                  {getInitials(active.name)}
                </div>
                {active.online && (
                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full bg-success border-2 border-card" />
                )}
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">{active.name}</p>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  {active.online ? (
                    <><Circle className="size-1.5 fill-success text-success" /> {onlineLabel}</>
                  ) : offlineLabel} · {active.role}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <Phone className="size-4" />
              </button>
              <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <Video className="size-4" />
              </button>
              <button className="p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors">
                <MoreHorizontal className="size-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {thread.length === 0 ? (
              <div className="flex h-full items-center justify-center">
                <p className="text-sm text-muted-foreground">{emptyMsg}</p>
              </div>
            ) : (
              thread.map((msg) => (
                <div key={msg.id} className={cn("flex", msg.isOwn ? "justify-end" : "justify-start")}>
                  {!msg.isOwn && (
                    <div className={cn("mr-2 flex size-7 shrink-0 items-center justify-center self-end rounded-full text-xs font-semibold", active.color)}>
                      {getInitials(active.name)}
                    </div>
                  )}
                  <div className={cn(
                    "max-w-[70%] rounded-2xl px-4 py-2.5 text-sm",
                    msg.isOwn
                      ? "rounded-br-sm bg-primary text-white"
                      : "rounded-bl-sm bg-secondary text-foreground"
                  )}>
                    <p>{msg.content}</p>
                    <p className={cn("mt-1 text-right text-[10px]", msg.isOwn ? "text-white/60" : "text-muted-foreground")}>
                      {msg.time}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <div className="border-t border-border p-3">
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder={msgPh}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                className="flex-1 h-9 rounded-lg border border-border bg-background px-4 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
              />
              <Button size="icon" onClick={sendMessage} disabled={!input.trim()}>
                <Send className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
