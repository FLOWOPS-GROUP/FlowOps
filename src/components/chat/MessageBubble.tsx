"use client";

interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
}

export function MessageBubble({ role, content }: MessageBubbleProps) {
  const isUser = role === "user";
  return (
    <div className={"chat-message-enter flex " + (isUser ? "justify-end" : "justify-start")}>
      <div
        className={
          isUser
            ? "max-w-[85%] rounded-2xl rounded-br-sm bg-bright-600 px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm"
            : "max-w-[85%] rounded-2xl rounded-bl-sm border border-ink-200 bg-white px-4 py-2.5 text-sm leading-relaxed text-ink-800 shadow-sm"
        }
      >
        <div className="whitespace-pre-wrap break-words">{content}</div>
      </div>
    </div>
  );
}
