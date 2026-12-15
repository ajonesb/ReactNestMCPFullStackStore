import { experimental_createMCPClient } from "ai";
import { env } from "@/config/env";

export interface McpToolSession {
  tools: Awaited<
    ReturnType<Awaited<ReturnType<typeof experimental_createMCPClient>>["tools"]>
  >;
  close: () => Promise<void>;
}

class McpService {
  async connectOrderTools(): Promise<McpToolSession> {
    const client = await experimental_createMCPClient({
      transport: {
        type: "sse",
        url: env.mcpSseUrl,
      },
      name: "Order Service",
    });

    const tools = await client.tools();

    return {
      tools,
      close: async () => {
        try {
          await client.close();
        } catch {
          // Ignore close errors if transport is already closed
        }
      },
    };
  }
}

export const mcpService = new McpService();
