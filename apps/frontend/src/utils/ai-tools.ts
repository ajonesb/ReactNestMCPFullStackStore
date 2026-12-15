import { experimental_createMCPClient, tool } from "ai";
import { z } from "zod";

import { fetchBooks } from "./apis";

const getProducts = tool({
  description: "Get all books from the database",
  parameters: z.object({}),
  execute: async () => await fetchBooks(),
});

const recommendBook = tool({
  description: "Use this tool to recommend an IT book to the user",
  parameters: z.object({
    id: z.string().describe("The id of the book to recommend"),
  }),
});

export default async function getTools() {
  const mcpClient = await experimental_createMCPClient({
    transport: {
      type: "sse",
      url: "http://127.0.0.1:8081/sse",
    },
    name: "Order Service",
  });

  const tools = await mcpClient.tools();
  return {
    ...tools,
    getProducts,
    recommendBook,
  };
}
