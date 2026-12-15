import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import remarkGfm from "remark-gfm";
import type { UIMessage } from "ai";
import BookRecommendation from "./BookRecommendation";

const REHYPE_PLUGINS = [rehypeRaw, rehypeSanitize, rehypeHighlight, remarkGfm];

interface ChatMessagesProps {
  messages: Array<UIMessage>;
  emptyText?: string;
  compact?: boolean;
}

export default function ChatMessages({
  messages,
  emptyText = "Ask me for AI book recommendations, check stock, or purchase a book.",
  compact = false,
}: ChatMessagesProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  if (!messages.length) {
    return (
      <div className="flex-1 flex items-center justify-center px-6 text-center text-zinc-400 text-sm">
        {emptyText}
      </div>
    );
  }

  return (
    <div ref={containerRef} className="flex-1 overflow-y-auto">
      <div className={compact ? "" : "max-w-3xl mx-auto w-full px-4"}>
        {messages.map(({ id, role, content, parts }) => {
          const recommendedBooks = (parts ?? []).filter(
            (part) =>
              part.type === "tool-invocation" &&
              part.toolInvocation.toolName === "recommendBook"
          );

          return (
            <div
              key={id}
              className={`py-3.5 ${
                role === "assistant"
                  ? "bg-zinc-900/50 border-y border-zinc-800/50"
                  : "bg-transparent"
              }`}
            >
              {content.length > 0 && (
                <div className="flex items-start gap-3 px-4">
                  <div
                    className={`w-6 h-6 rounded-md flex items-center justify-center text-[11px] font-semibold shrink-0 mt-0.5 ${
                      role === "assistant"
                        ? "bg-emerald-500 text-zinc-950"
                        : "bg-zinc-700 text-zinc-100"
                    }`}
                  >
                    {role === "assistant" ? "AI" : "Y"}
                  </div>
                  <div className="flex-1 min-w-0">
                    <ReactMarkdown
                      className={`prose dark:prose-invert max-w-none ${
                        compact ? "prose-sm" : ""
                      }`}
                      rehypePlugins={REHYPE_PLUGINS}
                    >
                      {content}
                    </ReactMarkdown>
                  </div>
                </div>
              )}

              {recommendedBooks.map((toolCall) =>
                toolCall.type === "tool-invocation" ? (
                  <div
                    key={toolCall.toolInvocation.toolCallId}
                    className="max-w-[85%] mx-auto px-4"
                  >
                    <BookRecommendation id={toolCall.toolInvocation.args.id} />
                  </div>
                ) : null
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
