import { createOpenAI } from "@ai-sdk/openai";
import { streamText, tool, type CoreMessage, type Message } from "ai";
import { z } from "zod";
import { env } from "@/config/env";
import { booksService } from "./books.service";
import { mcpService } from "./mcp.service";

export const SYSTEM_PROMPT = `You are an AI assistant for an up-to-date IT, AI, and Software Engineering bookstore.

We specialize in the best AI & LLM books, plus Full Stack, Frontend, Programming Languages, and Software Architecture books.
You can search or list books using the getProducts tool (with optional query or category filters) and recommend a book visually using the recommendBook tool.

You also have access to a fulfillment server via MCP:
- Check book stock levels using the getInventory tool.
- Purchase a book using the purchase tool.

After purchasing a book, tell the customer they've made a great choice and their order will be processed soon so they can start reading in no time.
`;

const localTools = {
  getProducts: tool({
    description:
      "Get IT & AI books from the catalog. Optionally filter by keyword query or category (AI & LLMs, Full Stack, Frontend, Programming Languages, Architecture & Craft).",
    parameters: z.object({
      query: z
        .string()
        .optional()
        .describe(
          "Optional search keyword (title, author, or topic like RAG, LLMs, React, Rust)"
        ),
      category: z.string().optional().describe("Optional category filter"),
    }),
    execute: async ({ query, category }) =>
      booksService.getAll({ q: query, category }),
  }),
  recommendBook: tool({
    description: "Use this tool to recommend an IT or AI book to the user",
    parameters: z.object({
      id: z.string().describe("The id of the book to recommend"),
    }),
  }),
};

class ChatService {
  private createModel() {
    return createOpenAI({
      baseURL: env.ollamaBaseUrl,
      apiKey: "ollama",
    })(env.ollamaModel);
  }

  async streamChat(
    messages: Array<CoreMessage> | Array<Omit<Message, "id">>
  ): Promise<Response> {
    const mcpSession = await mcpService.connectOrderTools();

    try {
      const result = streamText({
        model: this.createModel(),
        messages,
        system: SYSTEM_PROMPT,
        maxSteps: 10,
        tools: {
          ...mcpSession.tools,
          ...localTools,
        },
        onFinish: async () => {
          await mcpSession.close();
        },
      });

      return result.toDataStreamResponse();
    } catch (error) {
      await mcpSession.close();
      console.error("[ChatService.streamChat] error:", error);
      return new Response(
        JSON.stringify({
          error: error instanceof Error ? error.message : "Unknown error",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }
}

export const chatService = new ChatService();
