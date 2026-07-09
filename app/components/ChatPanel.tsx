"use client";

import { useState } from "react";
import type { ChatMessage } from "@/app/lib/chatTypes";
import type { ChatResponse, ChatErrorResponse } from "@/app/lib/types";
import { MessageList } from "./MessageList";
import { ChatInput } from "./ChatInput";
import { EmptyState } from "./EmptyState";

export function ChatPanel({
  sessionId,
  onMessageSent,
}: {
  sessionId: string | null;
  onMessageSent: () => void;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  async function handleSend(text: string) {
    if (!sessionId) return;

    const userMessage: ChatMessage = { id: crypto.randomUUID(), role: "user", text };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, sessionId }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as ChatErrorResponse | null;
        setMessages((prev) => [
          ...prev,
          {
            id: crypto.randomUUID(),
            role: "system",
            text: body?.error ?? "Coach couldn't respond right now. Please try again.",
          },
        ]);
        return;
      }

      const data = (await res.json()) as ChatResponse;
      setMessages((prev) => [
        ...prev,
        { id: crypto.randomUUID(), role: "coach", text: data.reply },
      ]);
      onMessageSent();
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "system",
          text: "Coach couldn't respond right now. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      {messages.length === 0 && !isLoading ? (
        <EmptyState onSelect={handleSend} />
      ) : (
        <MessageList messages={messages} isLoading={isLoading} />
      )}
      <ChatInput onSend={handleSend} disabled={isLoading || !sessionId} />
    </div>
  );
}
