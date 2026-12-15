import { Controller, Get, Post, Query, Req, Res } from "@nestjs/common";
import type { Request, Response } from "express";
import { McpSessionService } from "./mcp-session.service";

@Controller()
export class McpController {
  constructor(private readonly sessionService: McpSessionService) {}

  @Get("sse")
  async connectSse(@Res() res: Response): Promise<void> {
    await this.sessionService.createSseSession(res);
  }

  @Post("messages")
  async handleMessages(
    @Query("sessionId") sessionId: string | undefined,
    @Req() req: Request,
    @Res() res: Response
  ): Promise<void> {
    await this.sessionService.handlePostMessage(sessionId, req, res);
  }
}
