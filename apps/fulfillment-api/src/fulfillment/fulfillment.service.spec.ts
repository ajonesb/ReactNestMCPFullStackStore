import { BadRequestException, NotFoundException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { FulfillmentService } from "./fulfillment.service";
import { ProductsClientService } from "./products-client.service";
import type { Book } from "./dto/fulfillment.dto";

const MOCK_BOOKS: Book[] = [
  {
    id: 1,
    name: "Designing Data-Intensive Applications",
    image: "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg",
    description: "Distributed data systems book",
    shortDescription: "Distributed data systems book",
    price: 49,
  },
  {
    id: 2,
    name: "Clean Code",
    image: "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg",
    description: "Software craftsmanship book",
    shortDescription: "Software craftsmanship book",
    price: 39,
  },
];

describe("FulfillmentService", () => {
  let service: FulfillmentService;
  let productsClient: { fetchProducts: jest.Mock };

  beforeEach(async () => {
    productsClient = {
      fetchProducts: jest.fn().mockResolvedValue(MOCK_BOOKS),
    };

    const moduleRef = await Test.createTestingModule({
      providers: [
        FulfillmentService,
        { provide: ProductsClientService, useValue: productsClient },
      ],
    }).compile();

    service = moduleRef.get(FulfillmentService);
  });

  it("joins inventory items with book details", async () => {
    const inventory = await service.getInventory();

    expect(productsClient.fetchProducts).toHaveBeenCalledTimes(1);
    expect(inventory).toHaveLength(2);
    expect(inventory[0].book?.name).toBe("Designing Data-Intensive Applications");
    expect(inventory[0].quantity).toBeGreaterThanOrEqual(5);
  });

  it("returns orders sorted newest first", async () => {
    const orders = await service.getOrders();

    expect(orders.length).toBeGreaterThanOrEqual(5);
    const timestamps = orders.map((o) => new Date(o.orderDate).getTime());
    for (let i = 1; i < timestamps.length; i++) {
      expect(timestamps[i - 1]).toBeGreaterThanOrEqual(timestamps[i]);
    }
  });

  it("creates an order and decrements inventory on purchase", async () => {
    const before = await service.getInventory();
    const initialQty = before.find((i) => i.bookId === 1)!.quantity;

    const order = await service.purchase({
      customerName: "Alan",
      items: [{ bookId: 1, quantity: 2 }],
    });

    expect(order.customerName).toBe("Alan");
    expect(order.totalAmount).toBe(49 * 2);

    const after = await service.getInventory();
    const remainingQty = after.find((i) => i.bookId === 1)!.quantity;
    expect(remainingQty).toBe(initialQty - 2);
  });

  it("throws BadRequestException on invalid request body", async () => {
    await expect(
      service.purchase({ customerName: "", items: [] })
    ).rejects.toThrow(BadRequestException);
  });

  it("throws NotFoundException for unknown bookId", async () => {
    await expect(
      service.purchase({
        customerName: "Alan",
        items: [{ bookId: 999, quantity: 1 }],
      })
    ).rejects.toThrow(NotFoundException);
  });

  it("throws BadRequestException when quantity exceeds available inventory", async () => {
    await expect(
      service.purchase({
        customerName: "Alan",
        items: [{ bookId: 1, quantity: 999 }],
      })
    ).rejects.toThrow(BadRequestException);
  });
});
