import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import type { Book } from "@/types/book";

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link
      to="/books/$bookId"
      params={{ bookId: book.id.toString() }}
      className="group flex flex-col rounded-xl bg-zinc-900/60 border border-zinc-800/80 hover:border-zinc-600 overflow-hidden transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="relative aspect-[3/4] w-full bg-zinc-950/90 p-5 flex items-center justify-center overflow-hidden border-b border-zinc-800/60">
        <img
          src={book.image}
          alt={book.name}
          loading="lazy"
          className="h-full w-full object-contain drop-shadow-md group-hover:scale-[1.03] transition-transform duration-300"
        />

        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-medium tracking-wide rounded-md bg-zinc-900/90 text-emerald-400 border border-zinc-800">
          {book.category}
        </span>

        <span className="absolute top-2.5 right-2.5 px-2 py-0.5 text-[10px] font-medium rounded-md bg-zinc-900/90 text-zinc-400 border border-zinc-800">
          {book.year}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 mb-1">
          <p className="text-xs text-zinc-400 truncate">{book.author}</p>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 shrink-0">
            <Star className="w-3 h-3 fill-amber-400" />
            {book.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="text-sm font-semibold text-zinc-100 group-hover:text-emerald-400 transition-colors line-clamp-2 mb-1.5 leading-snug">
          {book.name}
        </h3>

        <p className="text-xs text-zinc-400 line-clamp-2 mb-3 flex-1 leading-relaxed">
          {book.shortDescription}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {book.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-1.5 py-0.5 text-[10px] rounded bg-zinc-800/80 text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between pt-2.5 border-t border-zinc-800/70">
          <span className="text-base font-semibold text-zinc-100">
            ${book.price}
          </span>
          <span className="text-xs text-zinc-400 group-hover:text-emerald-400 transition-colors">
            Details &rarr;
          </span>
        </div>
      </div>
    </Link>
  );
}
