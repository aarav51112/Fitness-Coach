import type { ChatMessage } from "@/app/lib/chatTypes";

export function MessageBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";
  const isSystem = message.role === "system";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[38rem] rounded-2xl px-4 py-3 text-[0.95rem] leading-relaxed whitespace-pre-wrap ${
          isUser
            ? "bg-teal text-bg"
            : isSystem
              ? "border border-danger/40 bg-danger/10 text-danger"
              : "bg-surface text-chalk"
        }`}
      >
        {message.text}
      </div>
    </div>
  );
}
