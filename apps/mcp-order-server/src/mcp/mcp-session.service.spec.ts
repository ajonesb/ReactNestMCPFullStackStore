import { BadRequestException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import type { Request, Response } from "express";
import { McpServerFactory } from "./mcp-server.factory";
import { McpSessionService } from "./mcp-session.service";

describe("McpSessionService", () => {
  let service: McpSessionService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [
        McpSessionService,
        { provide: McpServerFactory, useValue: { create: jest.fn() } },
      ],
    }).compile();

    service = moduleRef.get(McpSessionService);
  });

  it("throws BadRequestException when sessionId is missing", async () => {
    await expect(
      service.handlePostMessage(undefined, {} as Request, {} as Response)
    ).rejects.toThrow(BadRequestException);
  });

  it("throws BadRequestException for an unknown sessionId", async () => {
    await expect(
      service.handlePostMessage("unknown-id", {} as Request, {} as Response)
    ).rejects.toThrow(BadRequestException);
  });

  it("starts with zero active sessions", () => {
    expect(service.getActiveSessionCount()).toBe(0);
  });
});
