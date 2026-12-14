import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Coupon from "@/models/Coupon";

// ✅ Turn a coupon on/off (admin)
export async function PATCH(request, { params }) {
  try {
    const user = await getUser();
    if (user?.role !== "admin") return NextResponse.json({ message: "Admin only" }, { status: 403 });

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Coupon not found" }, { status: 404 });

    const { active } = await request.json();
    await connectDB();
    const coupon = await Coupon.findByIdAndUpdate(id, { active: Boolean(active) }, { returnDocument: "after" });
    if (!coupon) return NextResponse.json({ message: "Coupon not found" }, { status: 404 });

    return NextResponse.json(coupon);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// ✅ Delete coupon (admin)
export async function DELETE(request, { params }) {
  try {
    const user = await getUser();
    if (user?.role !== "admin") return NextResponse.json({ message: "Admin only" }, { status: 403 });

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Coupon not found" }, { status: 404 });

    await connectDB();
    const coupon = await Coupon.findByIdAndDelete(id);
    if (!coupon) return NextResponse.json({ message: "Coupon not found" }, { status: 404 });

    return NextResponse.json({ message: "Coupon deleted successfully" });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
