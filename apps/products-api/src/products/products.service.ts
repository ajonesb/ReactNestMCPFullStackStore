import { Injectable, NotFoundException } from "@nestjs/common";
import books from "./data/books";
import type { Book } from "./dto/book.dto";

@Injectable()
export class ProductsService {
  private readonly catalog: Book[] = books;

  private resolveImageUrl(image: string, baseUrl: string): string {
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }
    return `${baseUrl}${image}`;
  }

  findAll(baseUrl: string): Book[] {
    return this.catalog.map((book) => ({
      ...book,
      image: this.resolveImageUrl(book.image, baseUrl),
    }));
  }

  findOne(id: number, baseUrl: string): Book {
    const book = this.catalog.find((item) => item.id === id);
    if (!book) {
      throw new NotFoundException(`Book with id ${id} not found`);
    }
    return {
      ...book,
      image: this.resolveImageUrl(book.image, baseUrl),
    };
  }
}
