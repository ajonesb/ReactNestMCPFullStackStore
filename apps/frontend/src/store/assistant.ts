import { fetchBooks, type Book } from "@/utils/apis";
import { Store } from "@tanstack/store";

export const showAIAssistant = new Store(false);

export const bookList = new Store<Book[]>([]);

fetchBooks().then((data) => bookList.setState(() => data));
