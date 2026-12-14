"use client";

import ProductList from "@/components/ProductList";
import { useShop } from "@/context/ShopContext";

export default function WishlistClient() {
  const {
    wishlist,
    addToCart,
    toggleWishlist,
    isFavorite,
  } = useShop();

  return (
    <main className="container">
      <h1>Wishlist</h1>

      {wishlist.length === 0 ? (
        <p className="no-products">
          Your wishlist is empty.
        </p>
      ) : (
        <ProductList
          products={wishlist}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          isFavorite={isFavorite}
        />
      )}
    </main>
  );
}
