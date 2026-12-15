import { Link, createFileRoute } from "@tanstack/react-router";
import { fetchBooks } from "../../utils/apis";

export const Route = createFileRoute("/books/$bookId")({
  component: RouteComponent,
  loader: async ({ params }) => {
    const books = await fetchBooks();
    const book = books.find((item) => item.id === +params.bookId);
    if (!book) {
      throw new Error("Book not found");
    }
    return book;
  },
});

function RouteComponent() {
  const book = Route.useLoaderData();

  return (
    <div className="relative min-h-[100vh] flex items-center bg-black text-white p-5">
      <div className="relative z-10 w-[60%] bg-gray-900/60 backdrop-blur-md rounded-2xl p-8 border border-gray-800/50 shadow-xl">
        <Link
          to="/"
          className="inline-block mb-4 text-emerald-400 hover:text-emerald-300"
        >
          &larr; Back to all books
        </Link>
        <h1 className="text-3xl font-bold mb-4">{book.name}</h1>
        <p className="text-gray-300 mb-6">{book.description}</p>
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-emerald-400">
            ${book.price}
          </div>
          <button className="bg-emerald-600 hover:bg-emerald-500 text-white px-6 py-2 rounded-lg transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      <div className="absolute top-0 right-0 w-[55%] h-full z-0">
        <div className="w-full h-full overflow-hidden rounded-2xl border-4 border-gray-800 shadow-2xl bg-gray-900">
          <img
            src={book.image}
            alt={book.name}
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
}
