import ProductCard from "./ProductCard";

import type { Product } from "../types";

type ProductListProps = {
    products: Product[];
    addToCart: (product: Product) => void;
    toggleWishlist: (product: Product) => void;
    isFavorite: (id: number) => boolean;
};

function ProductList(props: ProductListProps) {
  if (props.products.length === 0) {
    return (
      <p className="no-products">
        No products found. Try changing your search or filters.
      </p>
    );
  }

  return (
    <div className="products-grid">
      {props.products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          addToCart={props.addToCart}
          toggleWishlist={props.toggleWishlist}
          isFavorite={props.isFavorite}
        />
      ))}
    </div>
  );
}

export default ProductList;