"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product }) {
  const { addToCart } = useCart();

  return (
    <button className="btn btn-card" onClick={() => addToCart(product)}>
      Order Now
    </button>
  );
}
