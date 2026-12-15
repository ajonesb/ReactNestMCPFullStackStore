import { createAPIFileRoute } from "@tanstack/react-start/api";
import { streamText } from "ai";

import { SYSTEM_PROMPT, createModel } from "../../utils/ai-config";
import getTools from "../../utils/ai-tools";

export const APIRoute = createAPIFileRoute("/api/chat")({
  POST: async ({ request }) => {
    try {
      const { messages } = await request.json();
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
      console.error("[/api/chat] error:", error);
      return new Response(
        JSON.stringify({
          error: error instanceof Error ? error.message : "Unknown error",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  },
});
