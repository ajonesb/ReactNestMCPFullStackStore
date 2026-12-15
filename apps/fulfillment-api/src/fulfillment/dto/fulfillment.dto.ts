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

export interface InventoryItemWithDetails extends InventoryItem {
  book: Book | undefined;
}

export interface OrderItem {
  bookId: number;
  quantity: number;
}

export interface Order {
  id: number;
  customerName: string;
  items: OrderItem[];
  totalAmount: number;
  orderDate: string;
}

export interface PurchaseDto {
  customerName: string;
  items: OrderItem[];
}
