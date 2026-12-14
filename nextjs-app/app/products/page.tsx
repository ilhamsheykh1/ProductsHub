import { Suspense } from "react";

import type {
  Product,
  Category,
  ProductsResponse,
  SortOption,
} from "@/types";

import { isSortOption } from "@/types";
import ProductsClient from "@/components/ProductsClient";

type ProductsPageProps = {
  searchParams: Promise<{
    search?: string;
    category?: string;
    sort?: string;
    minPrice?: string;
    maxPrice?: string;
    rating?: string;
    page?: string;
  }>;
};

type ProductsContentProps = {
  searchParams: ProductsPageProps["searchParams"];
  products: Product[];
  categories: Category[];
};

async function getProducts(): Promise<Product[]> {
  const response = await fetch(
    "https://dummyjson.com/products?limit=0",
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to load products");
  }

  const data: ProductsResponse = await response.json();

  return data.products;
}

async function getCategories(): Promise<Category[]> {
  const response = await fetch(
    "https://dummyjson.com/products/categories",
    {
      next: {
        revalidate: 3600,
      },
    }
  );

  if (!response.ok) {
    throw new Error("Failed to load categories");
  }

  const data: Category[] = await response.json();

  return data;
}

async function ProductsContent({
  searchParams,
  products,
  categories,
}: ProductsContentProps) {
  const params = await searchParams;

  const sortValue = params.sort || "default";

  const initialSort: SortOption = isSortOption(sortValue)
    ? sortValue
    : "default";

  return (
    <ProductsClient
      products={products}
      categories={categories}
      initialSearch={params.search || ""}
      initialCategory={params.category || ""}
      initialSort={initialSort}
      initialMinPrice={params.minPrice || ""}
      initialMaxPrice={params.maxPrice || ""}
      initialMinRating={params.rating || ""}
    />
  );
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <Suspense
      fallback={
        <main className="container">
          <h1>Products</h1>
          <p>Loading products...</p>
        </main>
      }
    >
      <ProductsContent
        searchParams={searchParams}
        products={products}
        categories={categories}
      />
    </Suspense>
  );
}
