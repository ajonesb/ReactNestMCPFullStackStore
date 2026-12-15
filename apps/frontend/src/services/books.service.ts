import { queryOptions } from "@tanstack/react-query";
import { env } from "@/config/env";
import type { Book, BookFilter } from "@/types/book";

class BooksService {
  async getAll(filters?: BookFilter): Promise<Book[]> {
    const params = new URLSearchParams();
    if (filters?.q?.trim()) params.set("q", filters.q.trim());
    if (filters?.category && filters.category !== "All") {
      params.set("category", filters.category);
    }

    const qs = params.toString();
    const url = `${env.productsApiUrl}/products${qs ? `?${qs}` : ""}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch books (${response.status})`);
    }
    return (await response.json()) as Book[];
  }

  async getById(id: number): Promise<Book> {
    const response = await fetch(`${env.productsApiUrl}/products/${id}`);
    if (!response.ok) {
      throw new Error(`Book #${id} not found (${response.status})`);
    }
    return (await response.json()) as Book;
  }
}

export const booksService = new BooksService();

export const booksQueryOptions = () =>
  queryOptions({
    queryKey: ["books"],
    queryFn: () => booksService.getAll(),
    staleTime: 60_000,
  });

export const bookByIdQueryOptions = (id: number) =>
  queryOptions({
    queryKey: ["books", id],
    queryFn: () => booksService.getById(id),
    staleTime: 60_000,
  });
