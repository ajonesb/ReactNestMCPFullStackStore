import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { booksQueryOptions } from "@/services/books.service";
import { showAIAssistant } from "@/store/assistant";

export default function BookRecommendation({ id }: { id: string }) {
  const navigate = useNavigate();
  const { data: books = [] } = useQuery(booksQueryOptions());

  const book = books.find((item) => item.id === +id);
  if (!book) {
    return null;
  }

  return (
    <div className="my-3 rounded-xl overflow-hidden border border-zinc-700/80 bg-zinc-900 flex gap-4 p-3">
      <div className="w-20 h-28 shrink-0 rounded-lg bg-zinc-950 p-1.5 flex items-center justify-center">
        <img
          src={book.image}
          alt={book.name}
          className="h-full w-full object-contain"
        />
      </div>

      <div className="flex flex-1 flex-col justify-between min-w-0">
        <div>
          <span className="text-[10px] font-medium text-emerald-400">
            {book.category} · {book.year}
          </span>
          <h3 className="text-sm font-semibold text-zinc-100 truncate">
            {book.name}
          </h3>
          <p className="text-xs text-zinc-400 line-clamp-2 mt-0.5">
            {book.shortDescription}
          </p>
        </div>

        <div className="flex items-center justify-between mt-2">
          <span className="text-sm font-bold text-emerald-400">
            ${book.price}
          </span>
          <button
            type="button"
            onClick={() => {
              navigate({
                to: "/books/$bookId",
                params: { bookId: book.id.toString() },
              });
              showAIAssistant.setState(() => false);
            }}
            className="bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-medium px-3 py-1 rounded-md text-xs transition-colors"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
