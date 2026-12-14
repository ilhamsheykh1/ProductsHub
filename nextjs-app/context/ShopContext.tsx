"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import type { Product, CartItem } from "@/types";

type ShopContextType = {
  cart: CartItem[];
  wishlist: Product[];
  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isFavorite: (id: number) => boolean;
};

const ShopContext = createContext<ShopContextType | undefined>(undefined);

export function ShopProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Product[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("productCart");
      const savedWishlist = localStorage.getItem("productWishlist");

      if (savedCart) {
        setCart(JSON.parse(savedCart) as CartItem[]);
      }

      if (savedWishlist) {
        setWishlist(JSON.parse(savedWishlist) as Product[]);
      }
    } catch (error) {
      console.error("Failed to load saved shopping data:", error);
    }

    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (!isLoaded) return;

    localStorage.setItem("productCart", JSON.stringify(cart));
    localStorage.setItem("productWishlist", JSON.stringify(wishlist));
  }, [cart, wishlist, isLoaded]);

  function addToCart(product: Product) {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previousCart,
        {
          ...product,
          quantity: 1,
        },
      ];
    });
  }

  function removeFromCart(id: number) {
    setCart((previousCart) =>
      previousCart.filter((item) => item.id !== id)
    );
  }

  function updateQuantity(id: number, quantity: number) {
    if (quantity < 1) return;

    setCart((previousCart) =>
      previousCart.map((item) =>
        item.id === id
          ? { ...item, quantity: quantity }
          : item
      )
    );
  }

  function clearCart() {
    setCart([]);
  }

  function toggleWishlist(product: Product) {
    setWishlist((previousWishlist) => {
      const exists = previousWishlist.some(
        (item) => item.id === product.id
      );

      if (exists) {
        return previousWishlist.filter(
          (item) => item.id !== product.id
        );
      }

      return [...previousWishlist, product];
    });
  }

  function isFavorite(id: number) {
    return wishlist.some((item) => item.id === id);
  }

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isFavorite,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const context = useContext(ShopContext);

  if (!context) {
    throw new Error("useShop must be used inside ShopProvider");
  }

  return context;
}
