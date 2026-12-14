import Coupon from "@/models/Coupon";
import { getDiscount } from "@/lib/discount";

// ✅ Check a coupon code. Returns { coupon, discount } or { error }
export async function applyCoupon(code, subtotal) {
  const coupon = await Coupon.findOne({ code: String(code).trim().toUpperCase() });

  if (!coupon || !coupon.active) return { error: "Invalid coupon code" };
  if (coupon.expiresAt && coupon.expiresAt < new Date()) return { error: "This coupon has expired" };
  if (coupon.maxUses > 0 && coupon.usedCount >= coupon.maxUses) {
    return { error: "This coupon has reached its usage limit" };
  }
  if (subtotal < coupon.minOrder) {
    return { error: `Minimum order for this coupon is $${coupon.minOrder.toFixed(2)}` };
  }

  return { coupon, discount: getDiscount(coupon, subtotal) };
}
