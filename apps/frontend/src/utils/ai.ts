import { createServerFn } from "@tanstack/react-start";
import { streamText } from "ai";

import { SYSTEM_PROMPT, createModel } from "./ai-config";
import getTools from "./ai-tools";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export const genAIResponse = createServerFn({ method: "POST", response: "raw" })
  .validator(
    (d: {
      messages: Array<Message>;
    }) => d
  )
  .handler(async ({ data }) => {
    try {
      const messages = data.messages.filter((msg) => msg.content.trim() !== "");
      const tools = await getTools();

      const result = streamText({
        model: createModel(),
        messages,
        system: SYSTEM_PROMPT,
        maxSteps: 10,
        tools,
      });

      return result.toDataStreamResponse();
    } catch (error) {
      console.error("[genAIResponse] error:", error);
      return new Response(
        JSON.stringify({
          error: error instanceof Error ? error.message : "Unknown error",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  });
