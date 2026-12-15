import { Search, Sparkles, X } from "lucide-react";
import {
  BOOK_CATEGORIES,
  type Book,
  type BookCategory,
} from "@/types/book";

const TRENDING_TOPICS = [
  "LLMs",
  "RAG",
  "AI Agents",
  "PyTorch",
  "TypeScript",
  "React",
  "Rust",
  "System Design",
];

interface CatalogToolbarProps {
  books: Book[];
  search: string;
  onSearchChange: (value: string) => void;
  selectedCategory: "All" | BookCategory;
  onCategoryChange: (category: "All" | BookCategory) => void;
}

export default function CatalogToolbar({
  books,
  search,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: CatalogToolbarProps) {
  return (
    <div className="border-b border-zinc-800/80 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="max-w-2xl mx-auto text-center mb-7">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-emerald-400 text-[11px] font-medium mb-3">
            <Sparkles className="w-3 h-3" />
            Curated AI, LLM & Software Engineering Library
          </div>

          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-zinc-100 mb-2">
            Find the Best AI & IT Books
          </h1>
          <p className="text-sm text-zinc-400">
            Browse top releases in AI Engineering, LLMs, Full Stack, Frontend,
            and Languages—or ask our MCP Assistant for recommendations and
            instant checkout.
          </p>
        </div>

        {/* Search Input */}
        <div className="max-w-xl mx-auto relative mb-4">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, author, or skill (LLMs, RAG, TypeScript, Rust)..."
            className="w-full rounded-lg bg-zinc-900 border border-zinc-800 pl-10 pr-9 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-emerald-500/70 focus:ring-1 focus:ring-emerald-500/40"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-zinc-500 hover:text-zinc-200"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Trending Topic Chips */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-6">
          <span className="text-[11px] text-zinc-500 mr-1">Topics:</span>
          {TRENDING_TOPICS.map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => onSearchChange(topic)}
              className="px-2.5 py-0.5 text-[11px] rounded-md bg-zinc-900 text-zinc-400 border border-zinc-800 hover:border-zinc-600 hover:text-zinc-200 transition-colors"
            >
              {topic}
            </button>
          ))}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          {BOOK_CATEGORIES.map((category) => {
            const count =
              category === "All"
                ? books.length
                : books.filter((b) => b.category === category).length;
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  active
                    ? "bg-emerald-500 text-zinc-950"
                    : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-zinc-700 hover:text-white"
                }`}
              >
                {category}{" "}
                <span className={active ? "opacity-75" : "text-zinc-500"}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
