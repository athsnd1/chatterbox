import { useEffect, useRef } from "react";
import { FaComments } from "react-icons/fa";
import type { Message } from "../types/message.type";

interface MessageBoardProps {
  messages: Message[];
}

export default function MessageBoard({ messages }: MessageBoardProps) {
  const scrollContainerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages]);

  return (
    <section ref={scrollContainerRef} className="message-scrollbar min-h-0 flex-1 overflow-y-auto pr-1">
      <header className="mb-6 text-left">
        <div className="flex items-center gap-2 text-2xl font-bold">
          <FaComments className="text-blue-400" aria-hidden="true" />
          <h1>Chatterbox</h1>
        </div>
      </header>

      {messages.length === 0 ? (
        <p className="text-slate-400">No messages yet. Be the first to say something.</p>
      ) : (
        <div className="space-y-3 pb-4">
          {messages.map((message, index) => (
            <p
              key={message.id ?? `${message.name}-${message.createdAt ?? index}`}
              className="break-words text-slate-200"
            >
              <span className="mr-2 font-bold text-blue-400">&gt;</span>
              <span className="font-semibold text-blue-400">{message.name || "anonymous"}</span>
              <span className="mx-1">:</span>
              <span className="whitespace-pre-wrap">{message.message}</span>
            </p>
          ))}
        </div>
      )}
    </section>
  );
}
