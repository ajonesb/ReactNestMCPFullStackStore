import "reflect-metadata";
import { NestFactory } from "@nestjs/core";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { AppModule } from "./app.module";
import { McpServerFactory } from "./mcp/mcp-server.factory";

async function bootstrapStdio() {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: false,
  });

  const serverFactory = app.get(McpServerFactory);
  const mcpServer = serverFactory.create();
  const transport = new StdioServerTransport();

  await mcpServer.connect(transport);
}

bootstrapStdio();
