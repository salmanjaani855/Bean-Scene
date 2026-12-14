"use client";

import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {
  const { updateQty, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <img src={item.image} alt={item.name} />
      <div className="cart-item-info">
        <h3>{item.name}</h3>
        <p>${item.price.toFixed(2)} each</p>
      </div>
      <div className="qty">
        <button aria-label="Decrease quantity" onClick={() => updateQty(item._id, item.qty - 1)} disabled={item.qty <= 1}>
          <Minus size={16} />
        </button>
        <span>{item.qty}</span>
        <button aria-label="Increase quantity" onClick={() => updateQty(item._id, item.qty + 1)} disabled={item.qty >= 50}>
          <Plus size={16} />
        </button>
      </div>
      <strong className="cart-item-total">${(item.price * item.qty).toFixed(2)}</strong>
      <button className="icon-btn" aria-label={`Remove ${item.name}`} onClick={() => removeFromCart(item._id)}>
        <Trash2 size={18} />
      </button>
    </div>
  );
}
