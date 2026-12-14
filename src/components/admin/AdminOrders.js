"use client";

import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

const statuses = ["pending", "preparing", "delivered", "cancelled"];

export default function AdminOrders({ orders }) {
  const router = useRouter();

  // ✅ Change order status
  const updateStatus = async (id, status) => {
    const res = await fetch(`/api/orders/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) return toast.error(data.message);
    toast.success(`Order marked as ${status}`);
    router.refresh();
  };

  if (orders.length === 0) return <p className="empty-text">No orders yet.</p>;

  return (
    <div className="table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Order</th>
            <th>Customer</th>
            <th>Items</th>
            <th>Total</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order._id}>
              <td>#{order._id.slice(-6).toUpperCase()}</td>
              <td>
                {order.user?.name || "Deleted user"}
                <span className="muted block">{order.phone}</span>
              </td>
              <td>{order.items.map((item) => `${item.name} × ${item.qty}`).join(", ")}</td>
              <td>
                ${order.total.toFixed(2)}
                {order.couponCode && <span className="muted block">{order.couponCode}</span>}
              </td>
              <td>{new Date(order.createdAt).toLocaleDateString()}</td>
              <td>
                <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)} aria-label="Order status">
                  {statuses.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
