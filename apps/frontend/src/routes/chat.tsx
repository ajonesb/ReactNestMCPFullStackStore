import { useChat } from "@ai-sdk/react";
import { createFileRoute } from "@tanstack/react-router";
import { Sparkles } from "lucide-react";
import ChatComposer from "@/components/chat/ChatComposer";
import ChatMessages from "@/components/chat/ChatMessages";

function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, status, error } =
    useChat({ api: "/api/chat" });
  const isLoading = status === "submitted" || status === "streaming";

  return (
    <div className="flex flex-col h-[calc(100vh-53px)] bg-zinc-950 text-zinc-100">
      {messages.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center px-6">
          <div className="max-w-xl w-full text-center">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-xs font-medium mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              MCP-Powered Assistant
            </div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">
              AI Book Assistant
            </h1>
            <p className="text-sm text-zinc-400 mb-6">
              Ask for the best AI & software engineering books, check real-time
              stock, or place an order directly through MCP.
            </p>
            <ChatComposer
              input={input}
              onChange={handleInputChange}
              onSubmit={handleSubmit}
            />
          </div>
        </div>
      ) : (
        <>
          <ChatMessages messages={messages} />

          <div className="border-t border-zinc-800 bg-zinc-950/90 px-4 py-3">
            <div className="max-w-3xl mx-auto">
              {isLoading && (
                <div className="pb-2 text-xs text-emerald-400 animate-pulse">
                  Assistant is thinking...
                </div>
              )}
              {error && (
                <div className="mb-2 rounded-md border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
                  Error: {error.message}
                </div>
              )}
              <ChatComposer
                input={input}
                onChange={handleInputChange}
                onSubmit={handleSubmit}
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export const Route = createFileRoute("/chat")({
  component: ChatPage,
});
