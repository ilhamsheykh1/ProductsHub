export type Review = {
  reviewerName: string;
  reviewerEmail: string;
  rating: number;
  comment: string;
  date: string;
};

export type Product = {
  id: number;
  title: string;
  description: string;
  category: string;
  brand?: string;
  price: number;
  rating: number;
  stock: number;
  thumbnail: string;
  images: string[];
  reviews?: Review[];
};

export type Category = {
  slug: string;
  name: string;
  url: string;
};

export type CartItem = Product & {
  quantity: number;
};

export type ProductsResponse = {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
};

export type SortOption =
  | "default"
  | "price-asc"
  | "price-desc"
  | "name-asc";

export function isSortOption(value: string): value is SortOption {
  return (
    value === "default" ||
    value === "price-asc" ||
    value === "price-desc" ||
    value === "name-asc"
  );
}