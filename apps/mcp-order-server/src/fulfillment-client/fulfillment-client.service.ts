import { Injectable } from "@nestjs/common";

export interface PurchaseItemInput {
  bookId: number;
  quantity: number;
}

export interface PurchaseInput {
  items: PurchaseItemInput[];
  customerName: string;
}

@Injectable()
export class FulfillmentClientService {
  private readonly baseUrl =
    process.env.FULFILLMENT_API_URL || "http://127.0.0.1:8080";

  async getOrders(): Promise<unknown> {
    const res = await fetch(`${this.baseUrl}/orders`);
    return res.json();
  }

  async getInventory(): Promise<unknown> {
    const res = await fetch(`${this.baseUrl}/inventory`);
    return res.json();
  }

  async purchase(input: PurchaseInput): Promise<unknown> {
    const res = await fetch(`${this.baseUrl}/purchase`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(input),
    });
    return res.json();
  }
}
