"use client";

import { useState } from "react";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const { count } = useCart();

  const close = () => setOpen(false);

  return (
    <nav className={`nav container ${open ? "open" : ""}`}>
      <Link href="/" className="logo" onClick={close}>Bean Scene</Link>

      <button className="nav-toggle" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span></span><span></span><span></span>
      </button>

      <div className="nav-menu" onClick={close}>
        <ul className="nav-links">
          <li><Link href="/">Home</Link></li>
          <li><Link href="/#menu">Menu</Link></li>
          <li><Link href="/#about">About Us</Link></li>
          <li><Link href="/#contact">Contact Us</Link></li>
          {user && <li><Link href="/orders">My Orders</Link></li>}
          {user?.role === "admin" && <li><Link href="/admin">Admin</Link></li>}
        </ul>

        <div className="nav-actions">
          <Link href="/cart" className="nav-cart" aria-label={`Cart, ${count} items`}>
            <ShoppingBag size={24} />
            {count > 0 && <span className="cart-count">{count}</span>}
          </Link>

          {user ? (
            <>
              <span className="nav-user">Hi, {user.name.split(" ")[0]}</span>
              <button className="btn btn-sm" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" className="nav-signin">Sign In</Link>
              <Link href="/signup" className="btn btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
