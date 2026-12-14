"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function OrderCard({ order }) {
  const router = useRouter();

  // ✅ Cancel order (only while it's still pending)
  const cancelOrder = async () => {
    if (!confirm("Cancel this order?")) return;
    const res = await fetch(`/api/orders/${order._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: "cancelled" }),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message);
    toast.success("Order cancelled");
    router.refresh(); // re-runs the server page so the new status shows
  };

  return (
    <article className="order-card">
      <div className="order-head">
        <div>
          <h3>Order #{order._id.slice(-6).toUpperCase()}</h3>
          <p className="muted">{new Date(order.createdAt).toLocaleString()}</p>
        </div>
        <span className={`badge badge-${order.status}`}>{order.status}</span>
      </div>

      <ul className="order-items">
        {order.items.map((item) => (
          <li key={item.name}>
            <img src={item.image} alt="" />
            <span>{item.name} × {item.qty}</span>
            <span>${(item.price * item.qty).toFixed(2)}</span>
          </li>
        ))}
      </ul>

      <div className="order-foot">
        <div className="muted">
          <p>{order.address} · {order.phone}</p>
          {order.couponCode && <p>Coupon {order.couponCode}: -${order.discount.toFixed(2)}</p>}
        </div>
        <div className="order-total">
          <strong>${order.total.toFixed(2)}</strong>
          {order.status === "pending" && <button className="text-btn" onClick={cancelOrder}>Cancel order</button>}
        </div>
      </div>
    </article>
  );
}
