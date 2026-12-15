import { Injectable } from "@nestjs/common";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { OrderToolsService } from "./tools/order.tools";

@Injectable()
export class McpServerFactory {
  constructor(private readonly orderTools: OrderToolsService) {}

  create(): McpServer {
    const server = new McpServer({
      name: "Fulfillment MCP Server",
      version: "1.0.0",
    });

    this.orderTools.register(server);
    return server;
  }
}
