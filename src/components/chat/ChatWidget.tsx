"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { ChatLauncher } from "./ChatLauncher";
import { ChatPanel } from "./ChatPanel";
import { mergeConversationState, newConversationState, type ConversationState } from "@/lib/ai/state";

const STORAGE_KEY = "flowops_session_v1";
const HISTORY_KEY = "flowops_history_v1";

interface PersistedSession {
  sessionId: string;
  state: ConversationState;
}

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

function loadSession(): PersistedSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as PersistedSession;
    if (!parsed?.sessionId || !parsed?.state) return null;
    return parsed;
  } catch { return null; }
}

function saveSession(session: PersistedSession) {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(session)); } catch {}
}

function loadHistory(): ChatMessage[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as ChatMessage[];
    return Array.isArray(parsed) ? parsed : [];
  } catch { return []; }
}

function saveHistory(messages: ChatMessage[]) {
  if (typeof window === "undefined") return;
  try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(messages.slice(-40))); } catch {}
}

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const mounted = useIsClient();
  const [messages, setMessages] = useState<ChatMessage[]>(() => (typeof window === "undefined" ? [] : loadHistory()));
  const [state, setState] = useState<ConversationState | null>(() => {
    if (typeof window === "undefined") return null;
    const persisted = loadSession();
    return persisted ? mergeConversationState(persisted.state) : null;
  });
  const [sessionId, setSessionId] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    return loadSession()?.sessionId ?? null;
  });
  const [submitting, setSubmitting] = useState(false);
  const [pending, setPending] = useState(false);
  const [leadSubmitted, setLeadSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!mounted || !sessionId || !state) return;
    saveSession({ sessionId, state });
  }, [mounted, sessionId, state]);

  useEffect(() => { if (!mounted) return; saveHistory(messages); }, [mounted, messages]);

  const scrollRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    if (!open || !scrollRef.current) return;
    scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, open, pending]);

  const sendMessage = useCallback(async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || pending) return;
    setError(null);
    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setPending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, message: trimmed, state, history: messages.slice(-10) }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || "Request failed");
      }
      const data = (await res.json()) as { sessionId: string; assistantMessage: string; state: ConversationState };
      setSessionId(data.sessionId);
      setState(mergeConversationState(data.state));
      setMessages((prev) => [...prev, { role: "assistant", content: data.assistantMessage }]);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Something went wrong. Please try again.";
      setError(message);
      setMessages((prev) => [...prev, { role: "assistant", content: "Apologies - I could not process that just now. Please try again in a moment." }]);
    } finally {
      setPending(false);
    }
  }, [messages, pending, sessionId, state]);

  const submitLead = useCallback(async () => {
    if (!state?.qualification.email || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sessionId, qualification: state.qualification, source: "chat_widget" }),
      });
      if (!res.ok) {
        const errBody = await res.json().catch(() => ({}));
        throw new Error(errBody.error || "Failed to submit");
      }
      setLeadSubmitted(true);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Submission failed";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }, [sessionId, state, submitting]);

  const reset = useCallback(() => {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(HISTORY_KEY);
    }
    setSessionId(null);
    setState(newConversationState());
    setMessages([]);
    setLeadSubmitted(false);
    setError(null);
  }, []);

  const readyForLead = useMemo(() => {
    if (!state) return false;
    return (
      state.stage === "AWAITING_LEAD" ||
      state.stage === "HANDOFF" ||
      (!!state.qualification.email && !!state.qualification.name && !!state.qualification.challenge)
    );
  }, [state]);

  if (!mounted) return null;

  return (
    <>
      <ChatPanel
        open={open}
        onClose={() => setOpen(false)}
        messages={messages}
        pending={pending}
        onSend={sendMessage}
        readyForLead={readyForLead}
        leadSubmitted={leadSubmitted}
        submitting={submitting}
        onSubmitLead={submitLead}
        onReset={reset}
        error={error}
        scrollRef={scrollRef}
      />
      <ChatLauncher open={open} onClick={() => setOpen((v) => !v)} />
    </>
  );
}
