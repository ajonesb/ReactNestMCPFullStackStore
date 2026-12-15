import { Injectable } from "@nestjs/common";
import type { Book } from "./dto/fulfillment.dto";

@Injectable()
export class ProductsClientService {
  private readonly baseUrl =
    process.env.PRODUCTS_API_URL || "http://127.0.0.1:8082";

  async fetchProducts(): Promise<Book[]> {
    const response = await fetch(`${this.baseUrl}/products`);
    if (!response.ok) {
      throw new Error(
        `Failed to fetch products from ${this.baseUrl}: ${response.status}`
      );
    }
    return (await response.json()) as Book[];
  }
}
