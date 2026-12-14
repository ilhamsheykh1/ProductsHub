"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import { useShop } from "@/context/ShopContext";
import formatPrice from "@/lib/formatPrice";

import type { Product } from "@/types";

type ProductDetailsClientProps = {
  product: Product;
};

export default function ProductDetailsClient({
  product,
}: ProductDetailsClientProps) {
  const [selectedImage, setSelectedImage] = useState<string>(
    product.images && product.images.length > 0
      ? product.images[0]
      : product.thumbnail
  );

  const { addToCart } = useShop();
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!modalOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setModalOpen(false);
      }
    };

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [modalOpen]);

  const images =
    product.images && product.images.length > 0
      ? product.images
      : [product.thumbnail];

  return (
    <div className="container product-details">
      <Link href="/products" className="back-to-products">
        Back to Products
      </Link>

      <div className="product-gallery">
        <div className="gallery-thumbnails">
          {images.map((image, index) => {
            return (
              <button
                className={
                  selectedImage === image
                    ? "thumbnail active-thumbnail"
                    : "thumbnail"
                }
                type="button"
                key={index}
                onClick={() => setSelectedImage(image)}
              >
                <Image
                  src={image}
                  alt={product.title + " " + (index + 1)}
                  width={100}
                  height={100}
                />
              </button>
            );
          })}
        </div>

        <div className="main-image-container">
          <button
            type="button"
            className="main-image-button"
            onClick={() => setModalOpen(true)}
            aria-label="Enlarge product image"
          >
            <Image
              className="main-product-image"
              src={selectedImage}
              alt={product.title}
              width={600}
              height={600}
              priority
            />
          </button>

          <p className="image-hint">Click image to enlarge</p>
        </div>
      </div>

      <div className="details-info">
        <h1>{product.title}</h1>

        <p>Brand: {product.brand || "Not specified"}</p>

        <p>Category: {product.category}</p>

        <p className="details-price">
          Price: {formatPrice(product.price)}
        </p>

        <p>Rating: ★ {product.rating}</p>

        <p>Stock: {product.stock}</p>

        <p className="details-description">
          {product.description}
        </p>

        <button
          className="add-button"
          type="button"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>

      <section className="reviews-section">
        <h2>Customer Reviews</h2>

        {product.reviews && product.reviews.length > 0 ? (
          product.reviews.map((review, index) => {
            return (
              <div className="review-card" key={index}>
                <h3>{review.reviewerName}</h3>

                <p className="review-rating">
                  Rating: {"★".repeat(review.rating)}
                </p>

                <p>{review.comment}</p>

                <p>
                  <strong>Email:</strong> {review.reviewerEmail}
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {new Date(review.date).toLocaleDateString()}
                </p>
              </div>
            );
          })
        ) : (
          <p>No reviews available.</p>
        )}
      </section>

      {modalOpen && (
        <div
          className="image-modal"
          onClick={() => setModalOpen(false)}
        >
          <button
            className="modal-close"
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Close image"
          >
            ×
          </button>

          <Image
            src={selectedImage}
            alt={product.title}
            className="modal-image"
            width={900}
            height={900}
            onClick={(event) => event.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
