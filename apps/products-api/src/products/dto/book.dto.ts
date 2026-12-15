export type BookCategory =
  | "AI & LLMs"
  | "Full Stack"
  | "Frontend"
  | "Programming Languages"
  | "Architecture & Craft";

export interface Book {
  id: number;
  name: string;
  author: string;
  year: number;
  category: BookCategory;
  tags: string[];
  rating: number;
  image: string;
  description: string;
  shortDescription: string;
  price: number;
  isLatest?: boolean;
  isRecommended?: boolean;
  isPopular?: boolean;
}
