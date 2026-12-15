import type { ReactNode } from "react";
import type { Book } from "@/types/book";
import BookCard from "./BookCard";

interface BookShelfProps {
  title: string;
  subtitle: string;
  icon: ReactNode;
  books: Book[];
  actionLabel?: string;
  onAction?: () => void;
}

export default function BookShelf({
  title,
  subtitle,
  icon,
  books,
  actionLabel,
  onAction,
}: BookShelfProps) {
  if (books.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-5">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            {icon}
            <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
              {title}
            </h2>
          </div>
          <p className="text-xs text-zinc-400">{subtitle}</p>
        </div>

        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
          >
            {actionLabel} &rarr;
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
