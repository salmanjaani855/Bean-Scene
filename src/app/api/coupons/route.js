import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Coupon from "@/models/Coupon";

// ✅ Get all coupons (admin)
export async function GET() {
  try {
    const user = await getUser();
    if (user?.role !== "admin") return NextResponse.json({ message: "Admin only" }, { status: 403 });

    await connectDB();
    const coupons = await Coupon.find().sort({ createdAt: -1 });
    return NextResponse.json(coupons);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// ✅ Create coupon (admin)
export async function POST(request) {
  try {
    const user = await getUser();
    if (user?.role !== "admin") return NextResponse.json({ message: "Admin only" }, { status: 403 });

    const { code, type, value, minOrder, maxUses, expiresAt } = await request.json();

    if (!code || !value) {
      return NextResponse.json({ message: "Code and value are required" }, { status: 400 });
    }
    if (Number(value) <= 0 || (type === "percent" && Number(value) > 100)) {
      return NextResponse.json({ message: "Percent must be between 1 and 100" }, { status: 400 });
    }

    await connectDB();
    const exists = await Coupon.findOne({ code: code.trim().toUpperCase() });
    if (exists) return NextResponse.json({ message: "Coupon code already exists" }, { status: 400 });

    const coupon = await Coupon.create({
      code,
      type,
      value: Number(value),
      minOrder: Number(minOrder) || 0,
      maxUses: Number(maxUses) || 0,
      expiresAt: expiresAt || null,
    });
    return NextResponse.json(coupon, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
