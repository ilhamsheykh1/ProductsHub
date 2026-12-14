"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import Filters from "@/components/Filters";
import ProductList from "@/components/ProductList";
import { useShop } from "@/context/ShopContext";

import type { Product, Category, SortOption } from "@/types";

type ProductsClientProps = {
  products: Product[];
  categories: Category[];
  initialSearch: string;
  initialCategory: string;
  initialSort: SortOption;
  initialMinPrice: string;
  initialMaxPrice: string;
  initialMinRating: string;
};

const PRODUCTS_PER_PAGE = 8;

export default function ProductsClient(props: ProductsClientProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const {
    addToCart,
    toggleWishlist,
    isFavorite,
  } = useShop();

  const [search, setSearch] = useState(props.initialSearch);
  const [category, setCategory] = useState(props.initialCategory);
  const [sort, setSort] = useState<SortOption>(props.initialSort);
  const [minPrice, setMinPrice] = useState(props.initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(props.initialMaxPrice);
  const [minRating, setMinRating] = useState(props.initialMinRating);

  function updateUrl(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    if (key !== "page") {
      params.delete("page");
    }

    const query = params.toString();

    router.replace(query ? pathname + "?" + query : pathname, {
      scroll: false,
    });
  }

  function handleSearchChange(value: string) {
    setSearch(value);
    updateUrl("search", value);
  }

  function handleCategoryChange(value: string) {
    setCategory(value);
    updateUrl("category", value);
  }

  function handleSortChange(value: string) {
    if (
      value === "default" ||
      value === "price-asc" ||
      value === "price-desc" ||
      value === "name-asc"
    ) {
      setSort(value);
      updateUrl("sort", value === "default" ? "" : value);
    }
  }

  function handleMinPriceChange(value: string) {
    setMinPrice(value);
    updateUrl("minPrice", value);
  }

  function handleMaxPriceChange(value: string) {
    setMaxPrice(value);
    updateUrl("maxPrice", value);
  }

  function handleRatingChange(value: string) {
    setMinRating(value);
    updateUrl("rating", value);
  }

  function clearFilters() {
    setSearch("");
    setCategory("");
    setSort("default");
    setMinPrice("");
    setMaxPrice("");
    setMinRating("");

    router.replace(pathname, {
      scroll: false,
    });
  }

  const filteredProducts = useMemo(() => {
    const query = search.trim().toLowerCase();

    let result = props.products.filter((product) => {
      const matchesSearch =
        product.title.toLowerCase().includes(query) ||
        (product.description || "").toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);

      const matchesCategory =
        category === "" || product.category === category;

      const matchesMinPrice =
        minPrice === "" || product.price >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" || product.price <= Number(maxPrice);

      const matchesRating =
        minRating === "" || product.rating >= Number(minRating);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesMinPrice &&
        matchesMaxPrice &&
        matchesRating
      );
    });

    if (sort === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sort === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    if (sort === "name-asc") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    }

    return result;
  }, [
    props.products,
    search,
    category,
    minPrice,
    maxPrice,
    minRating,
    sort,
  ]);

  const totalPages = Math.ceil(
    filteredProducts.length / PRODUCTS_PER_PAGE
  );

  const currentPage = Math.min(
    Math.max(Number(searchParams.get("page")) || 1, 1),
    Math.max(totalPages, 1)
  );

  const startIndex = (currentPage - 1) * PRODUCTS_PER_PAGE;

  const visibleProducts = filteredProducts.slice(
    startIndex,
    startIndex + PRODUCTS_PER_PAGE
  );

  function changePage(page: number) {
    const params = new URLSearchParams(searchParams.toString());

    if (page > 1) {
      params.set("page", String(page));
    } else {
      params.delete("page");
    }

    const query = params.toString();

    router.replace(query ? pathname + "?" + query : pathname, {
      scroll: true,
    });
  }

  return (
    <main className="container">
      <h1>Products</h1>

      <Filters
        search={search}
        onSearchChange={handleSearchChange}
        categories={props.categories}
        category={category}
        onCategoryChange={handleCategoryChange}
        sort={sort}
        onSortChange={handleSortChange}
        minPrice={minPrice}
        onMinPriceChange={handleMinPriceChange}
        maxPrice={maxPrice}
        onMaxPriceChange={handleMaxPriceChange}
        minRating={minRating}
        onRatingChange={handleRatingChange}
        onClear={clearFilters}
      />

      {filteredProducts.length === 0 ? (
        <div className="no-products">
          <p>No products found.</p>
          <button type="button" onClick={clearFilters}>
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <ProductList
            products={visibleProducts}
            addToCart={addToCart}
            toggleWishlist={toggleWishlist}
            isFavorite={isFavorite}
          />

          <div className="pagination">
            <button
              type="button"
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const page = index + 1;

              return (
                <button
                  type="button"
                  key={page}
                  className={
                    currentPage === page ? "active-page" : ""
                  }
                  onClick={() => changePage(page)}
                >
                  {page}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>

          <p className="page-info">
            Page {currentPage} of {totalPages}
          </p>
        </>
      )}
    </main>
  );
}
