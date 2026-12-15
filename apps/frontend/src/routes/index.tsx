import { createFileRoute } from "@tanstack/react-router";
import { Flame, Heart, Sparkles } from "lucide-react";

import BookCard from "@/components/books/BookCard";
import BookShelf from "@/components/books/BookShelf";
import CatalogToolbar from "@/components/books/CatalogToolbar";
import { useBookCatalog, type SortOption } from "@/hooks/useBookCatalog";
import { booksService } from "@/services/books.service";

export const Route = createFileRoute("/")({
  component: CatalogPage,
  loader: async () => booksService.getAll(),
});

function CatalogPage() {
  const books = Route.useLoaderData();
  const {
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
  } = useBookCatalog(books);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <CatalogToolbar
        books={books}
        search={search}
        onSearchChange={setSearch}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <main className="max-w-7xl mx-auto px-6 py-10">
        {!isFiltering && (
          <>
            <BookShelf
              title="Latest in AI & Tech"
              subtitle="Fresh releases on AI engineering, LLMs, and modern programming"
              icon={<Sparkles className="w-4 h-4 text-emerald-400" />}
              books={latestBooks}
              actionLabel="Explore all AI & LLMs"
              onAction={() => setSelectedCategory("AI & LLMs")}
            />

            <BookShelf
              title="Books We Think You'll Love"
              subtitle="Editorial picks for full-stack and AI engineers"
              icon={<Heart className="w-4 h-4 text-rose-400" />}
              books={recommendedBooks}
            />

            <BookShelf
              title="Most Popular in AI & Technology"
              subtitle="Highest-rated essentials trusted by software engineers"
              icon={<Flame className="w-4 h-4 text-amber-400" />}
              books={popularBooks}
            />
          </>
        )}

        <section>
          <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
            <div>
              <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
                {isFiltering
                  ? selectedCategory !== "All"
                    ? `${selectedCategory} Books`
                    : "Search Results"
                  : "Browse All Books"}
              </h2>
              <p className="text-xs text-zinc-400">
                Showing {filteredBooks.length} of {books.length} books
                {search.trim() ? ` matching "${search.trim()}"` : ""}
              </p>
            </div>

            <div className="flex items-center gap-3">
              {isFiltering && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-zinc-400 hover:text-zinc-100 underline"
                >
                  Reset filters
                </button>
              )}

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort books"
                className="rounded-lg bg-zinc-900 border border-zinc-800 px-3 py-1.5 text-xs text-zinc-200 focus:outline-none focus:border-emerald-500/70"
              >
                <option value="featured">Sort: Featured</option>
                <option value="newest">Sort: Newest First</option>
                <option value="rating">Sort: Highest Rated</option>
                <option value="price-asc">Sort: Price (Low to High)</option>
              </select>
            </div>
          </div>

          {filteredBooks.length === 0 ? (
            <div className="rounded-xl border border-zinc-800 bg-zinc-900/40 p-12 text-center">
              <p className="text-zinc-200 font-medium mb-1">
                No books match your filters.
              </p>
              <p className="text-xs text-zinc-500 mb-4">
                Try another keyword like &ldquo;LLMs&rdquo;, &ldquo;React&rdquo;,
                or &ldquo;Python&rdquo;.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 rounded-lg bg-emerald-500 text-zinc-950 text-xs font-semibold hover:bg-emerald-400 transition-colors"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
