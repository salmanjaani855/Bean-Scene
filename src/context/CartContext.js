"use client";

import { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [loaded, setLoaded] = useState(false);

  // ✅ Load the saved cart from the browser on first visit
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
    setLoaded(true);
  }, []);

  // ✅ Save the cart every time it changes (only after loading, or we'd save an empty cart)
  useEffect(() => {
    if (loaded) localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart, loaded]);

  // ✅ Add to cart (or +1 if it's already there)
  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item._id === product._id);
      if (exists) {
        return prev.map((item) => (item._id === product._id ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { ...product, qty: 1 }];
    });
    toast.success(`${product.name} added to your cart`, { icon: "☕" });
  };

  // ✅ Change quantity (1 to 50)
  const updateQty = (id, qty) => {
    if (qty < 1 || qty > 50) return;
    setCart((prev) => prev.map((item) => (item._id === id ? { ...item, qty } : item)));
  };

  const removeFromCart = (id) => setCart((prev) => prev.filter((item) => item._id !== id));
  const clearCart = () => setCart([]);

  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = Math.round(cart.reduce((sum, item) => sum + item.price * item.qty, 0) * 100) / 100;

  return (
    <CartContext.Provider value={{ cart, loaded, count, subtotal, addToCart, updateQty, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
