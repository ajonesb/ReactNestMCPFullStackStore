import { Test } from "@nestjs/testing";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { FulfillmentClientService } from "../../fulfillment-client/fulfillment-client.service";
import { McpServerFactory } from "../mcp-server.factory";
import { OrderToolsService } from "./order.tools";

describe("OrderToolsService (MCP Protocol)", () => {
  let client: Client;
  let fulfillmentClient: {
    getOrders: jest.Mock;
    getInventory: jest.Mock;
    purchase: jest.Mock;
  };
  let closeAll: () => Promise<void>;

  beforeEach(async () => {
    fulfillmentClient = {
      getOrders: jest.fn().mockResolvedValue([
        { id: 1, customerName: "Jane Doe", totalAmount: 135 },
      ]),
      getInventory: jest.fn().mockResolvedValue([
        { bookId: 1, quantity: 7 },
      ]),
      purchase: jest.fn().mockResolvedValue({
        id: 6,
        customerName: "Alan",
        items: [{ bookId: 1, quantity: 1 }],
        totalAmount: 49,
      }),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        OrderToolsService,
        McpServerFactory,
        { provide: FulfillmentClientService, useValue: fulfillmentClient },
      ],
    }).compile();

    const factory = moduleRef.get(McpServerFactory);
    const server = factory.create();

    const [clientTransport, serverTransport] =
      InMemoryTransport.createLinkedPair();
    client = new Client({ name: "test-client", version: "1.0.0" });

    await Promise.all([
      server.connect(serverTransport),
      client.connect(clientTransport),
    ]);

    closeAll = async () => {
      await client.close();
      await server.close();
    };
  });

  afterEach(async () => {
    await closeAll();
  });

  it("exposes getOrders, getInventory, and purchase tools", async () => {
    const { tools } = await client.listTools();
    const names = tools.map((t) => t.name).sort();
    expect(names).toEqual(["getInventory", "getOrders", "purchase"]);
  });

  it("executes getOrders via FulfillmentClientService", async () => {
    const result = await client.callTool({ name: "getOrders", arguments: {} });
    const text = (result.content as Array<{ type: string; text: string }>)[0]
      .text;

    expect(fulfillmentClient.getOrders).toHaveBeenCalledTimes(1);
    expect(JSON.parse(text)).toEqual([
      { id: 1, customerName: "Jane Doe", totalAmount: 135 },
    ]);
  });

  it("executes getInventory via FulfillmentClientService", async () => {
    const result = await client.callTool({
      name: "getInventory",
      arguments: {},
    });
    const text = (result.content as Array<{ type: string; text: string }>)[0]
      .text;

    expect(fulfillmentClient.getInventory).toHaveBeenCalledTimes(1);
    expect(JSON.parse(text)).toEqual([{ bookId: 1, quantity: 7 }]);
  });

  it("executes purchase with validated arguments", async () => {
    const result = await client.callTool({
      name: "purchase",
      arguments: {
        customerName: "Alan",
        items: [{ bookId: 1, quantity: 1 }],
      },
    });
    const text = (result.content as Array<{ type: string; text: string }>)[0]
      .text;

    expect(fulfillmentClient.purchase).toHaveBeenCalledWith({
      customerName: "Alan",
      items: [{ bookId: 1, quantity: 1 }],
    });
    expect(JSON.parse(text)).toMatchObject({
      id: 6,
      customerName: "Alan",
      totalAmount: 49,
    });
  });

  it("coerces stringified items JSON and strips zero-quantity items from local LLMs", async () => {
    await client.callTool({
      name: "purchase",
      arguments: {
        customerName: "Alan",
        items: JSON.stringify([
          { bookId: "1", quantity: "1" },
          { bookId: 2, quantity: 0 },
        ]),
      },
    });

    expect(fulfillmentClient.purchase).toHaveBeenCalledWith({
      customerName: "Alan",
      items: [{ bookId: 1, quantity: 1 }],
    });
  });
});
