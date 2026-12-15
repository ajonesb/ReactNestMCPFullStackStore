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

  it("returns all 22 IT & AI books with valid cover URLs", () => {
    const products = service.findAll("http://localhost:8082");

    expect(products).toHaveLength(22);
    expect(products[0]).toMatchObject({
      id: 1,
      name: "AI Engineering",
      author: "Chip Huyen",
      category: "AI & LLMs",
      image: "https://covers.openlibrary.org/b/isbn/9781098166304-L.jpg",
      price: 54,
    });
  });

  it("filters books by category", () => {
    const aiBooks = service.findAll("http://localhost:8082", {
      category: "AI & LLMs",
    });

    expect(aiBooks.length).toBe(8);
    expect(aiBooks.every((b) => b.category === "AI & LLMs")).toBe(true);
  });

  it("searches books by title, author, or tag", () => {
    const ragBooks = service.findAll("http://localhost:8082", { q: "RAG" });
    expect(ragBooks.length).toBeGreaterThanOrEqual(2);

    const chipBooks = service.findAll("http://localhost:8082", {
      q: "Chip Huyen",
    });
    expect(chipBooks).toHaveLength(2);
  });

  it("returns a single book by id", () => {
    const book = service.findOne(2, "http://localhost:8082");

    expect(book.name).toBe("Hands-On Large Language Models");
    expect(book.image).toBe(
      "https://covers.openlibrary.org/b/isbn/9781098150969-L.jpg"
    );
  });

  it("throws NotFoundException for an unknown book id", () => {
    expect(() => service.findOne(999, "http://localhost:8082")).toThrow(
      NotFoundException
    );
  });
});
