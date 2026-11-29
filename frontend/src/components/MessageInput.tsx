import type { FormEvent } from "react";
import { FaPaperPlane } from "react-icons/fa";

interface MessageInputProps {
  message: string;
  onMessageChange: (message: string) => void;
  onSend: () => void;
}

export default function MessageInput({ message, onMessageChange, onSend }: MessageInputProps) {
  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onSend();
  };

  return (
    <form onSubmit={handleSubmit} className="mt-6 flex gap-2 border-t border-slate-800 pt-4">
      <label className="flex-1">
        <span className="sr-only">Message</span>
        <input
          type="text"
          value={message}
          onChange={(event) => onMessageChange(event.target.value)}
          placeholder="Type a message..."
          className="w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-blue-500"
        />
      </label>
      <button
        type="submit"
        disabled={!message.trim()}
        aria-label="Send message"
        className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <FaPaperPlane aria-hidden="true" />
        <span>Send</span>
      </button>
    </form>
  );
}
