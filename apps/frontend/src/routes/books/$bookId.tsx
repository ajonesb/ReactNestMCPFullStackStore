import { Link, createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { booksService } from "@/services/books.service";
import { showAIAssistant } from "@/store/assistant";

export const Route = createFileRoute("/books/$bookId")({
  component: BookDetailPage,
  loader: async ({ params }) => booksService.getById(+params.bookId),
});

function BookDetailPage() {
  const book = Route.useLoaderData();

  return (
    <div className="min-h-[calc(100vh-53px)] bg-zinc-950 text-zinc-100 px-6 py-10">
      <div className="max-w-5xl mx-auto">
        <Link
          to="/"
          className="inline-block mb-6 text-xs font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
        >
          &larr; Back to all books
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 rounded-2xl bg-zinc-900/60 border border-zinc-800 p-6 md:p-8">
          <div className="md:col-span-5 flex items-center justify-center rounded-xl bg-zinc-950 p-6 border border-zinc-800/80">
            <img
              src={book.image}
              alt={book.name}
              className="max-h-[420px] w-full object-contain rounded-lg"
            />
          </div>

          <div className="md:col-span-7 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-zinc-800 text-emerald-400 border border-zinc-700">
                  {book.category}
                </span>
                <span className="px-2.5 py-0.5 text-[11px] font-medium rounded-md bg-zinc-800 text-zinc-300">
                  {book.year}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-amber-400 ml-1">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  {book.rating.toFixed(1)}
                </span>
              </div>

              <h1 className="text-2xl md:text-3xl font-bold tracking-tight mb-1">
                {book.name}
              </h1>
              <p className="text-sm text-zinc-400 mb-5">by {book.author}</p>

              <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                {book.description}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-8">
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 text-xs rounded bg-zinc-800/80 text-zinc-300 border border-zinc-700/60"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-zinc-800">
              <div>
                <div className="text-xs text-zinc-400">Price</div>
                <div className="text-2xl font-bold text-zinc-100">
                  ${book.price}
                </div>
              </div>

              <button
                type="button"
                onClick={() => showAIAssistant.setState(() => true)}
                className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
              >
                Buy with AI Assistant
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
