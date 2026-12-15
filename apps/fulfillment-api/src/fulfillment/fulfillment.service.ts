import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import { ProductsClientService } from "./products-client.service";
import type {
  Book,
  InventoryItem,
  InventoryItemWithDetails,
  Order,
  PurchaseDto,
} from "./dto/fulfillment.dto";

interface FulfillmentState {
  inventory: InventoryItem[];
  orders: Order[];
  books: Book[];
}

const INITIAL_ORDERS: Order[] = [
  {
    id: 2,
    customerName: "Jane Doe",
    items: [{ bookId: 3, quantity: 3 }],
    totalAmount: 135,
    orderDate: "2025-03-12",
  },
  {
    id: 3,
    customerName: "Bob Smith",
    items: [
      { bookId: 1, quantity: 1 },
      { bookId: 2, quantity: 2 },
    ],
    totalAmount: 127,
    orderDate: "2025-02-14",
  },
  {
    id: 5,
    customerName: "Mike Brown",
    items: [
      { bookId: 5, quantity: 2 },
      { bookId: 6, quantity: 1 },
    ],
    totalAmount: 132,
    orderDate: "2025-02-19",
  },
  {
    id: 4,
    customerName: "Alice Johnson",
    items: [{ bookId: 4, quantity: 1 }],
    totalAmount: 42,
    orderDate: "2025-01-19",
  },
  {
    id: 1,
    customerName: "John Doe",
    items: [
      { bookId: 1, quantity: 2 },
      { bookId: 2, quantity: 1 },
    ],
    totalAmount: 137,
    orderDate: "2025-01-17",
  },
];

@Injectable()
export class FulfillmentService {
  private state: FulfillmentState | null = null;

  constructor(private readonly productsClient: ProductsClientService) {}

  private async getState(): Promise<FulfillmentState> {
    if (!this.state) {
      const books = await this.productsClient.fetchProducts();
      const inventory: InventoryItem[] = books.map((book) => ({
        bookId: book.id,
        quantity: Math.floor(Math.random() * 10) + 5,
      }));
      const orders: Order[] = INITIAL_ORDERS.map((order) => ({
        ...order,
        items: order.items.map((item) => ({ ...item })),
      }));

      this.state = { inventory, orders, books };
    }
    return this.state;
  }

  async getInventory(): Promise<InventoryItemWithDetails[]> {
    const { inventory, books } = await this.getState();
    return inventory.map((item) => ({
      ...item,
      book: books.find((b) => b.id === item.bookId),
    }));
  }

  async getOrders(): Promise<Order[]> {
    const { orders } = await this.getState();
    return [...orders]
      .sort(
        (a, b) =>
          new Date(a.orderDate).getTime() - new Date(b.orderDate).getTime()
      )
      .reverse();
  }

  async purchase(dto: PurchaseDto): Promise<Order> {
    const { inventory, orders, books } = await this.getState();
    const { customerName, items } = dto || {};

    if (!customerName || !items || items.length === 0) {
      throw new BadRequestException("Invalid request body");
    }

    let totalAmount = 0;
    for (const item of items) {
      const inventoryItem = inventory.find((i) => i.bookId === item.bookId);
      const book = books.find((b) => b.id === item.bookId);

      if (!inventoryItem || !book) {
        throw new NotFoundException(`Book with id ${item.bookId} not found`);
      }

      if (inventoryItem.quantity < item.quantity) {
        throw new BadRequestException(
          `Insufficient inventory for book ${book.name}. Available: ${inventoryItem.quantity}`
        );
      }

      totalAmount += book.price * item.quantity;
    }

    const order: Order = {
      id: orders.length + 1,
      customerName,
      items,
      totalAmount,
      orderDate: new Date().toISOString(),
    };

    for (const item of items) {
      const inventoryItem = inventory.find((i) => i.bookId === item.bookId)!;
      inventoryItem.quantity -= item.quantity;
    }

    orders.push(order);
    return order;
  }
}
