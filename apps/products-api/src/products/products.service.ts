import { Injectable, NotFoundException } from "@nestjs/common";
import books from "./data/books";
import type { Book } from "./dto/book.dto";

export interface BookFilterOptions {
  q?: string;
  category?: string;
}

@Injectable()
export class ProductsService {
  private readonly catalog: Book[] = books;

  private resolveImageUrl(image: string, baseUrl: string): string {
    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }
    return `${baseUrl}${image}`;
  }

  findAll(baseUrl: string, filters: BookFilterOptions = {}): Book[] {
    const query = filters.q?.trim().toLowerCase();
    const category = filters.category?.trim().toLowerCase();

    return this.catalog
      .filter((book) => {
        if (category && category !== "all") {
          if (book.category.toLowerCase() !== category) {
            return false;
          }
        }
        if (query) {
          const haystack = [
            book.name,
            book.author,
            book.category,
            book.shortDescription,
            ...book.tags,
          ]
            .join(" ")
            .toLowerCase();
          return haystack.includes(query);
        }
        return true;
      })
      .map((book) => ({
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
