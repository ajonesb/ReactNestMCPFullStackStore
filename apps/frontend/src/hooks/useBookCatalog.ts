import { useMemo, useState } from "react";
import type { Book, BookCategory } from "@/types/book";

export type SortOption = "featured" | "newest" | "rating" | "price-asc";

export function useBookCatalog(books: Book[]) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | BookCategory
  >("All");
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const isFiltering = search.trim() !== "" || selectedCategory !== "All";

  const latestBooks = useMemo(
    () =>
      books
        .filter((b) => b.isLatest)
        .sort((a, b) => b.year - a.year || b.rating - a.rating)
        .slice(0, 4),
    [books]
  );

  const recommendedBooks = useMemo(
    () => books.filter((b) => b.isRecommended).slice(0, 4),
    [books]
  );

  const popularBooks = useMemo(
    () =>
      books
        .filter((b) => b.isPopular)
        .sort((a, b) => b.rating - a.rating || b.year - a.year)
        .slice(0, 4),
    [books]
  );

  const filteredBooks = useMemo(() => {
    const query = search.trim().toLowerCase();

    const matches = books.filter((book) => {
      if (selectedCategory !== "All" && book.category !== selectedCategory) {
        return false;
      }
      if (!query) return true;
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
    });

    switch (sortBy) {
      case "newest":
        return [...matches].sort((a, b) => b.year - a.year);
      case "rating":
        return [...matches].sort((a, b) => b.rating - a.rating);
      case "price-asc":
        return [...matches].sort((a, b) => a.price - b.price);
      default:
        return matches;
    }
  }, [books, search, selectedCategory, sortBy]);

  const resetFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSortBy("featured");
  };

  return {
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    sortBy,
    setSortBy,
    isFiltering,
    latestBooks,
    recommendedBooks,
    popularBooks,
    filteredBooks,
    resetFilters,
  };
}
