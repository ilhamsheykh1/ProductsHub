"use client";

import Cart from "@/components/Cart";
import { useShop } from "@/context/ShopContext";

export default function CartClient() {
  const {
    cart,
    updateQuantity,
    removeFromCart,
    clearCart,
  } = useShop();

  return (
    <Cart
      cart={cart}
      updateQuantity={updateQuantity}
      removeFromCart={removeFromCart}
      clearCart={clearCart}
    />
  );
}
