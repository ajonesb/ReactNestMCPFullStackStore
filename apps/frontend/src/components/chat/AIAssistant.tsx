import { useChat } from "@ai-sdk/react";
import { useStore } from "@tanstack/react-store";
import { Sparkles, X } from "lucide-react";
import { showAIAssistant } from "@/store/assistant";
import ChatComposer from "./ChatComposer";
import ChatMessages from "./ChatMessages";

export default function AIAssistant() {
  const isOpen = useStore(showAIAssistant);
  const { messages, input, handleInputChange, handleSubmit, status, error } =
    useChat({ api: "/api/chat" });
  const isLoading = status === "submitted" || status === "streaming";

  return (
    <div className="relative z-50">
      <button
        type="button"
        onClick={() => showAIAssistant.setState((open) => !open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-xs font-semibold transition-colors"
      >
        <Sparkles className="w-3.5 h-3.5" />
        AI Assistant
      </button>

      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-[680px] max-w-[92vw] h-[580px] bg-zinc-950 rounded-xl shadow-2xl border border-zinc-800 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800 bg-zinc-900/60">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-semibold text-zinc-100">
                AI Book Assistant
              </h3>
            </div>
            <button
              type="button"
              onClick={() => showAIAssistant.setState(() => false)}
              aria-label="Close AI Assistant"
              className="text-zinc-400 hover:text-zinc-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <ChatMessages messages={messages} compact />

          {isLoading && (
            <div className="px-4 py-2 text-xs text-emerald-400 animate-pulse">
              Assistant is thinking...
            </div>
          )}

          {error && (
            <div className="mx-3 mb-2 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              Error: {error.message}
            </div>
          )}

          <div className="p-3 border-t border-zinc-800 bg-zinc-950">
            <ChatComposer
              input={input}
              onChange={handleInputChange}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      )}
    </div>
  );
}
