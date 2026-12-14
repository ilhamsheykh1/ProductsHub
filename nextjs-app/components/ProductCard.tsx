import formatPrice from "@/lib/formatPrice";
import Link from "next/link";
import Image from "next/image";

import type { Product } from "@/types";

type ProductCardProps = {
    product: Product;
    toggleWishlist: (product: Product) => void;
    isFavorite: (id: number) => boolean;
    addToCart: (product: Product) => void;
};

function ProductCard(props: ProductCardProps) {
  const product = props.product;

  return (
    <article className="product-card">
      <button
        type="button"
        className="wishlist-button"
        onClick={() => {
          props.toggleWishlist(product);
        }}
      >
        {props.isFavorite(product.id) ? "❤️" : "♡"}
      </button>

      <Link
        href={"/products/" + product.id}
        className="product-details-link"
      >
        <div className="product-image">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={300}
            height={300}
          />
        </div>

        <div className="product-info">
          <span className="product-category">
            {product.brand || product.category}
          </span>

          <h3>{product.title}</h3>

          <p className="product-rating">
            <span>★</span> {product.rating}
          </p>

          <p className="product-price">
            {formatPrice(product.price)}
          </p>
        </div>
      </Link>

      <button
        className="add-button"
        type="button"
        onClick={() => {
          props.addToCart(product);
        }}
      >
        Add to Cart
      </button>
    </article>
  );
}

export default ProductCard;