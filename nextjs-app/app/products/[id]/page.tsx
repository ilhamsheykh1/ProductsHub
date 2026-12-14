import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import type { Product } from "@/types";
import ProductDetailsClient from "@/components/ProductDetailsClient";

type ProductPageProps = {
  params: Promise<{
    id: string;
  }>;
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(
      "https://dummyjson.com/products/" + id,
      {
        next: {
          revalidate: 3600,
        },
      }
    );

    if (!response.ok) {
      return null;
    }

    const data: Product = await response.json();

    return data;
  } catch (error) {
    console.error("Failed to fetch product:", error);
    return null;
  }
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return {
      title: "Product Not Found | ProductsHub",
    };
  }

  return {
    title: product.title + " | ProductsHub",
    description: product.description,
  };
}

async function ProductContent({
  params,
}: ProductPageProps) {
  const { id } = await params;

  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return <ProductDetailsClient product={product} />;
}

export default function ProductPage({
  params,
}: ProductPageProps) {
  return (
    <Suspense
      fallback={
        <main className="container">
          <h2>Loading product...</h2>
        </main>
      }
    >
      <ProductContent params={params} />
    </Suspense>
  );
}
