import { Injectable, Logger } from "@nestjs/common";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { FulfillmentClientService } from "../../fulfillment-client/fulfillment-client.service";

@Injectable()
export class OrderToolsService {
  private readonly logger = new Logger(OrderToolsService.name);

  constructor(private readonly fulfillmentClient: FulfillmentClientService) {}

  register(server: McpServer): void {
    server.tool("getOrders", "Get product orders", async () => {
      this.logger.debug("Fetching orders");
      const orders = await this.fulfillmentClient.getOrders();
      return {
        content: [{ type: "text", text: JSON.stringify(orders) }],
      };
    });

    server.tool("getInventory", "Get product inventory", async () => {
      this.logger.debug("Fetching inventory");
      const inventory = await this.fulfillmentClient.getInventory();
      return {
        content: [{ type: "text", text: JSON.stringify(inventory) }],
      };
    });

    const purchaseItemsSchema = z.preprocess(
      (val) => {
        if (typeof val === "string") {
          try {
            return JSON.parse(val);
          } catch {
            return val;
          }
        }
        return val;
      },
      z
        .array(
          z.object({
            bookId: z.coerce
              .number()
              .describe("ID of the book to purchase"),
            quantity: z.coerce
              .number()
              .describe("Quantity of books to purchase"),
          })
        )
        .describe("List of books to purchase")
    );

    server.tool(
      "purchase",
      "Purchase a product",
      {
        items: purchaseItemsSchema,
        customerName: z
          .string()
          .default("Guest")
          .describe("Name of the customer"),
      },
      async ({ items, customerName }) => {
        const validItems = items.filter((item) => item.quantity > 0);
        this.logger.debug(
          `Purchasing for ${customerName}: ${JSON.stringify(validItems)}`
        );
        const order = await this.fulfillmentClient.purchase({
          items: validItems,
          customerName: customerName || "Guest",
        });
        return {
          content: [{ type: "text", text: JSON.stringify(order) }],
        };
      }
    );
  }
}
