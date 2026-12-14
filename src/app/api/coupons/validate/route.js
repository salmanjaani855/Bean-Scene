import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { applyCoupon } from "@/lib/coupon";

// ✅ Check a coupon from the cart page
export async function POST(request) {
  try {
    const { code, subtotal } = await request.json();
    if (!code) return NextResponse.json({ message: "Enter a coupon code" }, { status: 400 });

    await connectDB();
    const result = await applyCoupon(code, Number(subtotal) || 0);
    if (result.error) return NextResponse.json({ message: result.error }, { status: 400 });

    const { coupon, discount } = result;
    return NextResponse.json({
      code: coupon.code,
      type: coupon.type,
      value: coupon.value,
      minOrder: coupon.minOrder,
      discount,
    });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
