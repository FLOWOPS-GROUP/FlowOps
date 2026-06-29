export function TypingIndicator() {
  return (
    <div className="chat-message-enter flex justify-start">
      <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-ink-200 bg-white px-4 py-3 shadow-sm">
        <span className="chat-typing-dot h-1.5 w-1.5 rounded-full bg-ink-400" />
        <span className="chat-typing-dot h-1.5 w-1.5 rounded-full bg-ink-400" />
        <span className="chat-typing-dot h-1.5 w-1.5 rounded-full bg-ink-400" />
      </div>
    </div>
  );
}
