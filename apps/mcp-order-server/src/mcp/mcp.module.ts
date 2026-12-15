import { Module } from "@nestjs/common";
import { FulfillmentClientService } from "../fulfillment-client/fulfillment-client.service";
import { McpController } from "./mcp.controller";
import { McpServerFactory } from "./mcp-server.factory";
import { McpSessionService } from "./mcp-session.service";
import { OrderToolsService } from "./tools/order.tools";

@Module({
  controllers: [McpController],
  providers: [
    FulfillmentClientService,
    OrderToolsService,
    McpServerFactory,
    McpSessionService,
  ],
  exports: [McpServerFactory],
})
export class McpModule {}
