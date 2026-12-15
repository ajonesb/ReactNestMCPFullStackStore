import { Send } from "lucide-react";
import type { ChangeEvent, FormEvent } from "react";

interface ChatComposerProps {
  input: string;
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void;
  onSubmit: (e: FormEvent) => void;
  placeholder?: string;
  disabled?: boolean;
}

export default function ChatComposer({
  input,
  onChange,
  onSubmit,
  placeholder = "Ask for AI books, check inventory, or buy a book...",
  disabled = false,
}: ChatComposerProps) {
  return (
    <form onSubmit={onSubmit}>
      <div className="relative">
        <textarea
          value={input}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          style={{ minHeight: "40px", maxHeight: "140px" }}
          className="w-full rounded-lg border border-zinc-700 bg-zinc-900 pl-3.5 pr-11 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/70 focus:ring-1 focus:ring-emerald-500/40 resize-none overflow-hidden"
          onInput={(e) => {
            const target = e.target as HTMLTextAreaElement;
            target.style.height = "auto";
            target.style.height = Math.min(target.scrollHeight, 140) + "px";
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              onSubmit(e);
            }
          }}
        />
        <button
          type="submit"
          disabled={disabled || !input.trim()}
          aria-label="Send message"
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-emerald-400 hover:text-emerald-300 disabled:text-zinc-600 transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </form>
  );
}
