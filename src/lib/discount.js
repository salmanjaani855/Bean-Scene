// ✅ Work out the discount for a coupon (used by the cart page AND the server)
export function getDiscount(coupon, subtotal) {
  if (!coupon || subtotal < coupon.minOrder) return 0;

  let discount = coupon.type === "percent" ? (subtotal * coupon.value) / 100 : coupon.value;
  discount = Math.min(discount, subtotal); // never more than the order itself
  return Math.round(discount * 100) / 100;
}
