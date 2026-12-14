"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import PageHeader from "@/components/PageHeader";
import CartItem from "@/components/CartItem";
import CartSummary from "@/components/CartSummary";

export default function CartPage() {
  const { cart, loaded, clearCart } = useCart();

  return (
    <>
      <PageHeader title="Your Cart" subtitle="Review your coffee before checkout" />
      <main className="page-body container">
        {!loaded ? (
          <p className="empty-text">Loading...</p>
        ) : cart.length === 0 ? (
          <div className="empty-state">
            <h2>Your cart is empty</h2>
            <p>Looks like you haven’t picked a coffee yet.</p>
            <Link href="/#menu" className="btn">Browse Menu</Link>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-list">
              {cart.map((item) => (
                <CartItem key={item._id} item={item} />
              ))}
              <button className="text-btn" onClick={clearCart}>Clear cart</button>
            </section>
            <CartSummary />
          </div>
        )}
      </main>
    </>
  );
}
