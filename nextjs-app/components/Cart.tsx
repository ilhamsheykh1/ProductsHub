"use client";

import formatPrice from "@/lib/formatPrice";
import Link from "next/link";
import Image from "next/image";

import type { CartItem } from "@/types";

type CartProps = {
    cart: CartItem[];
    updateQuantity: (id: number, quantity: number) => void;
    removeFromCart: (id: number) => void;
    clearCart: () => void;
};

function Cart(props: CartProps) {
  const total = props.cart.reduce((sum, item) => {
    return sum + item.price * item.quantity;
  }, 0);

  const totalItems = props.cart.reduce((sum, item) => {
    return sum + item.quantity;
  }, 0);

  return (
    <section className="cart-page">
      <div className="cart-heading">
        <div>
          <h1>Shopping Cart</h1>
          <p>{totalItems} items in your cart</p>
        </div>

        <Link className="continue-shopping" href="/products">
          Continue Shopping
        </Link>
      </div>

      {props.cart.length === 0 ? (
        <div className="empty-cart">
          <div className="empty-cart-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add some products and they will appear here.</p>

          <Link className="add-button empty-cart-button" href="/products">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {props.cart.map((item) => {
              return (
                <article className="cart-item" key={item.id}>
                  <Image
                    className="cart-item-image"
                    src={item.thumbnail}
                    alt={item.title}
                    width={120}
                    height={120}
                  />

                  <div className="cart-item-info">
                    <h3>{item.title}</h3>

                    <p className="cart-item-category">
                      {item.category}
                    </p>

                    <p className="cart-item-price">
                      {formatPrice(item.price)}
                    </p>

                    <div className="quantity-controls">
                      <button
                        type="button"
                        onClick={() => {
                          props.updateQuantity(
                            item.id,
                            item.quantity - 1
                          );
                        }}
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() => {
                          props.updateQuantity(
                            item.id,
                            item.quantity + 1
                          );
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-actions">
                    <strong>
                      {formatPrice(item.price * item.quantity)}
                    </strong>

                    <button
                      className="remove-item"
                      type="button"
                      onClick={() => {
                        props.removeFromCart(item.id);
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>{formatPrice(total)}</span>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="summary-total">
              <span>Total</span>
              <strong>{formatPrice(total)}</strong>
            </div>

            <button
              className="checkout-button"
              type="button"
              onClick={() => {
                alert("Checkout is not implemented yet.");
              }}
            >
              Proceed to Checkout
            </button>

            <button
              className="clear-cart-button"
              type="button"
              onClick={props.clearCart}
            >
              Clear Cart
            </button>
          </aside>
        </div>
      )}
    </section>
  );
}

export default Cart;