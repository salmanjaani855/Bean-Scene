"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

const emptyForm = { code: "", type: "percent", value: "", minOrder: "", maxUses: "", expiresAt: "" };

export default function CouponManager({ coupons }) {
  const router = useRouter();
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Create coupon
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/coupons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return toast.error(data.message);
      toast.success(`Coupon ${data.code} created`);
      setForm(emptyForm);
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  // ✅ Turn coupon on/off
  const toggleCoupon = async (coupon) => {
    const res = await fetch(`/api/coupons/${coupon._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !coupon.active }),
    });
    if (!res.ok) return toast.error("Could not update coupon");
    router.refresh();
  };

  // ✅ Delete coupon
  const deleteCoupon = async (coupon) => {
    if (!confirm(`Delete coupon ${coupon.code}?`)) return;
    const res = await fetch(`/api/coupons/${coupon._id}`, { method: "DELETE" });
    if (!res.ok) return toast.error("Could not delete coupon");
    toast.success("Coupon deleted");
    router.refresh();
  };

  return (
    <>
      <form className="coupon-create" onSubmit={handleSubmit}>
        <input name="code" placeholder="CODE" value={form.code} onChange={handleChange} required />
        <select name="type" value={form.type} onChange={handleChange} aria-label="Discount type">
          <option value="percent">% off</option>
          <option value="fixed">$ off</option>
        </select>
        <input name="value" type="number" min="1" step="0.01" placeholder="Value" value={form.value} onChange={handleChange} required />
        <input name="minOrder" type="number" min="0" step="0.01" placeholder="Min order $" value={form.minOrder} onChange={handleChange} />
        <input name="maxUses" type="number" min="0" placeholder="Max uses (0 = ∞)" value={form.maxUses} onChange={handleChange} />
        <input name="expiresAt" type="date" value={form.expiresAt} onChange={handleChange} aria-label="Expiry date" />
        <button className="btn" disabled={loading}>{loading ? "Adding..." : "Add Coupon"}</button>
      </form>

      <div className="table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Code</th>
              <th>Discount</th>
              <th>Min order</th>
              <th>Used</th>
              <th>Expires</th>
              <th>Active</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {coupons.map((coupon) => (
              <tr key={coupon._id}>
                <td><strong>{coupon.code}</strong></td>
                <td>{coupon.type === "percent" ? `${coupon.value}%` : `$${coupon.value.toFixed(2)}`}</td>
                <td>{coupon.minOrder ? `$${coupon.minOrder.toFixed(2)}` : "—"}</td>
                <td>{coupon.usedCount}{coupon.maxUses ? ` / ${coupon.maxUses}` : ""}</td>
                <td>{coupon.expiresAt ? new Date(coupon.expiresAt).toLocaleDateString() : "Never"}</td>
                <td>
                  <button className={`badge ${coupon.active ? "badge-delivered" : "badge-cancelled"}`} onClick={() => toggleCoupon(coupon)}>
                    {coupon.active ? "On" : "Off"}
                  </button>
                </td>
                <td>
                  <button className="icon-btn" aria-label={`Delete ${coupon.code}`} onClick={() => deleteCoupon(coupon)}>
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
