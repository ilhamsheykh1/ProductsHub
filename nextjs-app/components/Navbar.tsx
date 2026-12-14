"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useShop } from "@/context/ShopContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState<boolean>(false);

  const { cart, wishlist } = useShop();

  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const wishlistCount = wishlist.length;

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth > 768) {
        setMenuOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="navbar">
      <Link
        className="logo"
        href="/products"
        onClick={closeMenu}
      >
        ProductsHub
      </Link>

      <button
        className="hamburger-button"
        type="button"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        <span className={menuOpen ? "line open" : "line"}></span>
        <span className={menuOpen ? "line open" : "line"}></span>
        <span className={menuOpen ? "line open" : "line"}></span>
      </button>

      <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
        <Link href="/products" onClick={closeMenu}>
          Products
        </Link>

        <Link href="/wishlist" onClick={closeMenu}>
          Wishlist
          <span className="nav-count">{wishlistCount}</span>
        </Link>

        <Link href="/cart" onClick={closeMenu}>
          Cart
          <span className="nav-count">{cartCount}</span>
        </Link>
      </nav>
    </header>
  );
}
