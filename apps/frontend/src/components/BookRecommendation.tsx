import { useNavigate } from "@tanstack/react-router";
import { useStore } from "@tanstack/react-store";

import { bookList, showAIAssistant } from "../store/assistant";

export default function BookRecommendation({ id }: { id: string }) {
  const navigate = useNavigate();
  const books = useStore(bookList);

  const book = books.find((item) => item.id === +id);
  if (!book) {
    return null;
  }
  return (
    <div className="my-4 rounded-lg overflow-hidden border border-orange-500/20 bg-gray-800/50">
      <div className="aspect-[4/3] relative overflow-hidden">
        <img
          src={book.image}
          alt={book.name}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2">{book.name}</h3>
        <p className="text-sm text-gray-300 mb-3 line-clamp-2">
          {book.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <div className="text-lg font-bold text-emerald-400">
            ${book.price}
          </div>
          <button
            onClick={() => {
              navigate({
                to: "/books/$bookId",
                params: { bookId: book.id.toString() },
              });
              showAIAssistant.setState(() => false);
            }}
            className="bg-gradient-to-r from-orange-500 to-red-600 text-white px-4 py-1.5 rounded-lg text-sm hover:opacity-90 transition-opacity"
          >
            View Details
          </button>
        </div>
      </div>
    </div>
  );
}
