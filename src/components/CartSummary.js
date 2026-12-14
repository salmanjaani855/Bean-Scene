"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { getDiscount } from "@/lib/discount";

export default function CartSummary() {
  const { user } = useAuth();
  const { cart, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [code, setCode] = useState("");
  const [coupon, setCoupon] = useState(null);
  const [couponError, setCouponError] = useState("");
  const [form, setForm] = useState({ address: "", phone: "" });
  const [placing, setPlacing] = useState(false);

  // Recalculated on every render, so the discount updates when quantities change
  const discount = getDiscount(coupon, subtotal);
  const total = Math.round((subtotal - discount) * 100) / 100;

  // ✅ Check the coupon with the server
  const applyCoupon = async (e) => {
    e.preventDefault();
    setCouponError("");
    try {
      const res = await fetch("/api/coupons/validate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, subtotal }),
      });
      const data = await res.json();
      if (!res.ok) return setCouponError(data.message);

      setCoupon(data);
      setCode("");
      toast.success(`Coupon ${data.code} applied!`);
    } catch (err) {
      setCouponError("Something went wrong");
    }
  };

  // ✅ Place the order
  const placeOrder = async (e) => {
    e.preventDefault();
    setPlacing(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.map((item) => ({ productId: item._id, qty: item.qty })),
          couponCode: coupon?.code || "",
          ...form,
        }),
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.message);

      clearCart();
      toast.success("Order placed! ☕");
      router.push("/orders");
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <aside className="cart-summary">
      <h2>Order Summary</h2>

      {/* Coupon */}
      {coupon ? (
        <div className="coupon-applied">
          <span>
            <strong>{coupon.code}</strong> {coupon.type === "percent" ? `${coupon.value}% off` : `$${coupon.value} off`}
          </span>
          <button aria-label="Remove coupon" onClick={() => setCoupon(null)}><X size={16} /></button>
        </div>
      ) : (
        <form className="coupon-form" onSubmit={applyCoupon}>
          <input placeholder="Coupon code" value={code} onChange={(e) => setCode(e.target.value)} aria-label="Coupon code" />
          <button type="submit" disabled={!code.trim()}>Apply</button>
        </form>
      )}
      {couponError && <p className="form-error">{couponError}</p>}
      {coupon && subtotal < coupon.minOrder && (
        <p className="form-error">Add ${(coupon.minOrder - subtotal).toFixed(2)} more to use {coupon.code}</p>
      )}

      {/* Totals */}
      <div className="summary-row"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
      {discount > 0 && (
        <div className="summary-row discount"><span>Discount</span><span>-${discount.toFixed(2)}</span></div>
      )}
      <div className="summary-row total"><span>Total</span><span>${total.toFixed(2)}</span></div>

      {/* Checkout */}
      {user ? (
        <form className="checkout-form" onSubmit={placeOrder}>
          <label>
            Delivery address
            <textarea rows={2} value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} required />
          </label>
          <label>
            Phone
            <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} required />
          </label>
          <p className="muted">Payment: Cash on Delivery</p>
          <button className="btn" disabled={placing}>{placing ? "Placing order..." : "Place Order"}</button>
        </form>
      ) : (
        <Link href="/login?redirect=/cart" className="btn checkout-login">Sign in to place order</Link>
      )}
    </aside>
  );
}
