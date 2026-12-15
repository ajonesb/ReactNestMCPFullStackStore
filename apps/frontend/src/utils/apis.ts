export interface Book {
  id: number;
  name: string;
  image: string;
  description: string;
  shortDescription: string;
  price: number;
}

export interface InventoryItem {
  bookId: number;
  quantity: number;
}

export interface Order {
  id: number;
  customerName: string;
  items: Array<{
    bookId: number;
    quantity: number;
  }>;
  totalAmount: number;
  orderDate: string;
}

export const fetchBooks = async () => {
  const response = await fetch("http://127.0.0.1:8082/products");
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  return response.json() as unknown as Book[];
};
