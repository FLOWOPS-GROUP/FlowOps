"use client";

import { RefObject, useEffect, useRef } from "react";
import { MessageBubble } from "./MessageBubble";
import { ChatInput } from "./ChatInput";
import { TypingIndicator } from "./TypingIndicator";

interface ChatPanelProps {
  open: boolean;
  onClose: () => void;
  messages: Array<{ role: "user" | "assistant"; content: string }>;
  pending: boolean;
  onSend: (message: string) => void;
  readyForLead: boolean;
  leadSubmitted: boolean;
  submitting: boolean;
  onSubmitLead: () => void;
  onReset: () => void;
  error: string | null;
  scrollRef: RefObject<HTMLDivElement | null>;
}

export function ChatPanel({
  open,
  onClose,
  messages,
  pending,
  onSend,
  readyForLead,
  leadSubmitted,
  submitting,
  onSubmitLead,
  onReset,
  error,
  scrollRef,
}: ChatPanelProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => closeRef.current?.focus(), 50);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open, onClose]);

  if (!open) return null;

  const showLeadBar = readyForLead && !leadSubmitted;
  const showThanks = leadSubmitted;

  return (
    <div role="dialog" aria-label="FlowOps Assistant" aria-modal="true" className="fixed inset-0 z-40 flex items-end justify-end sm:inset-auto sm:bottom-24 sm:right-6">
      <div className="chat-panel-enter flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-2xl sm:h-[640px] sm:max-h-[85vh] sm:w-[400px] sm:rounded-2xl sm:border sm:border-ink-200">
        <header className="flex items-center justify-between gap-3 bg-gradient-to-br from-royal-700 via-royal-600 to-bright-700 px-4 py-3.5 text-white sm:rounded-t-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 ring-1 ring-white/20">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M9 9h6v6H9z" />
              </svg>
            </div>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-semibold tracking-tight">FlowOps Assistant</span>
              <span className="text-[11px] text-white/75">Business solutions consultant</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button type="button" onClick={onReset} aria-label="Restart conversation" className="rounded-md p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white" title="Restart conversation">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                <path d="M3 3v5h5" />
              </svg>
            </button>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close" className="rounded-md p-1.5 text-white/80 transition hover:bg-white/10 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </div>
        </header>

        <div
          ref={scrollRef}
          aria-live="polite"
          aria-relevant="additions"
          aria-label="Chat messages"
          className="chat-scroll flex-1 space-y-3 overflow-y-auto bg-ink-50 px-4 py-5"
        >
          {messages.length === 0 && !pending && (
            <div className="flex h-full items-center justify-center text-sm text-ink-500">Starting conversation...</div>
          )}
          {messages.map((m, i) => (
            <MessageBubble key={i} role={m.role} content={m.content} />
          ))}
          {pending && <TypingIndicator />}

          {showLeadBar && (
            <div className="chat-message-enter rounded-xl border border-bright-500/30 bg-white p-4 shadow-sm">
              <p className="text-sm font-semibold text-ink-900">Ready to connect you with a FlowOps specialist</p>
              <p className="mt-1 text-xs text-ink-500">We will use the contact details you have shared to send a tailored proposal and next steps.</p>
              <button type="button" onClick={onSubmitLead} disabled={submitting} className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60">
                {submitting ? "Submitting..." : "Submit & request consultation"}
              </button>
            </div>
          )}

          {showThanks && (
            <div className="chat-message-enter rounded-xl border border-green-500/30 bg-green-50 p-4">
              <p className="text-sm font-semibold text-green-700">Thank you - a FlowOps specialist will reach out within one business day.</p>
              <p className="mt-1 text-xs text-green-700/80">
                You can also contact us directly at{" "}
                <a href="mailto:flowopsystems@gmail.com" className="font-medium underline">flowopsystems@gmail.com</a> or 07936388107.
              </p>
            </div>
          )}

          {error && (
            <div className="chat-message-enter rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">{error}</div>
          )}
        </div>

        <div className="border-t border-ink-200 bg-white px-3 py-3 sm:rounded-b-2xl">
          <ChatInput onSend={onSend} disabled={pending || leadSubmitted} />
          <p className="mt-2 text-center text-[10px] text-ink-400">FlowOps Assistant - Powered by FlowOps Systems</p>
        </div>
      </div>
    </div>
  );
}
