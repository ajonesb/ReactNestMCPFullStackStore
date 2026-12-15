import { createFileRoute } from "@tanstack/react-router";
import { fetchBooks, fetchInventory } from "../utils/apis";

export const Route = createFileRoute("/")({
  component: RouteComponent,
  loader: async () => {
    const books = await fetchBooks();
    const inventory = await fetchInventory();
    return { books, inventory };
  },
});

function RouteComponent() {
  const { books, inventory } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-8 text-blue-300">
        IT Books Inventory
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => {
          const stock =
            inventory.find((item) => item.bookId === book.id)?.quantity ?? 0;
          return (
            <div
              key={book.id}
              className="bg-gray-800 rounded-lg overflow-hidden shadow-lg transition-transform hover:scale-105"
            >
              <img
                src={book.image}
                alt={book.name}
                className="w-full h-48 object-contain bg-gray-950 p-2"
              />
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h2 className="text-xl font-bold text-blue-400">
                    {book.name}
                  </h2>
                  <span className="text-green-400 font-bold">
                    ${book.price}
                  </span>
                </div>
                <p className="text-gray-300 mb-3">{book.shortDescription}</p>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-400">In Stock:</span>
                  <span
                    className={`font-bold ${
                      stock > 0 ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {stock} units
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
