import { NotFoundException } from "@nestjs/common";
import { Test } from "@nestjs/testing";
import { ProductsService } from "./products.service";

describe("ProductsService", () => {
  let service: ProductsService;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [ProductsService],
    }).compile();

    service = moduleRef.get(ProductsService);
  });

  it("returns all IT books with valid cover URLs", () => {
    const products = service.findAll("http://localhost:8082");

    expect(products).toHaveLength(9);
    expect(products[0]).toMatchObject({
      id: 1,
      name: "Designing Data-Intensive Applications",
      image: "https://covers.openlibrary.org/b/isbn/9781449373320-L.jpg",
      price: 49,
    });
  });

  it("returns a single book by id", () => {
    const book = service.findOne(2, "http://localhost:8082");

    expect(book.name).toBe("Clean Code");
    expect(book.image).toBe(
      "https://covers.openlibrary.org/b/isbn/9780132350884-L.jpg"
    );
  });

  it("throws NotFoundException for an unknown book id", () => {
    expect(() => service.findOne(999, "http://localhost:8082")).toThrow(
      NotFoundException
    );
  });
});
