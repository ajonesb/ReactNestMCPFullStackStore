import {
  BadRequestException,
  Injectable,
  Logger,
  OnModuleDestroy,
} from "@nestjs/common";
import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import type { Request, Response } from "express";
import { McpServerFactory } from "./mcp-server.factory";

export interface McpSession {
  transport: SSEServerTransport;
  server: McpServer;
}

@Injectable()
export class McpSessionService implements OnModuleDestroy {
  private readonly logger = new Logger(McpSessionService.name);
  private readonly sessions = new Map<string, McpSession>();

  constructor(private readonly serverFactory: McpServerFactory) {}

  async createSseSession(res: Response): Promise<void> {
    const transport = new SSEServerTransport("/messages", res);
    const server = this.serverFactory.create();

    this.sessions.set(transport.sessionId, { transport, server });
    this.logger.debug(`Opened MCP SSE session: ${transport.sessionId}`);

    res.on("close", () => {
      this.sessions.delete(transport.sessionId);
      this.logger.debug(`Closed MCP SSE session: ${transport.sessionId}`);
    });

    await server.connect(transport);
  }

  async handlePostMessage(
    sessionId: string | undefined,
    req: Request,
    res: Response
  ): Promise<void> {
    if (!sessionId) {
      throw new BadRequestException("Missing sessionId query parameter");
    }

    const session = this.sessions.get(sessionId);
    if (!session) {
      throw new BadRequestException("No active SSE connection for this session");
    }

    // Pass req.body because NestJS's Express JSON middleware already parsed the stream
    await session.transport.handlePostMessage(req, res, req.body);
  }

  getActiveSessionCount(): number {
    return this.sessions.size;
  }

  async onModuleDestroy(): Promise<void> {
    for (const [sessionId, { server }] of this.sessions.entries()) {
      this.logger.debug(`Closing MCP session on shutdown: ${sessionId}`);
      await server.close();
    }
    this.sessions.clear();
  }
}
