import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import Order from "@/models/Order";

const statuses = ["pending", "preparing", "delivered", "cancelled"];

// ✅ Update order status (admin: any status, user: cancel own pending order)
export async function PATCH(request, { params }) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ message: "Please login first" }, { status: 401 });

    const { id } = await params;
    if (!mongoose.isValidObjectId(id)) return NextResponse.json({ message: "Order not found" }, { status: 404 });

    const { status } = await request.json();
    if (!statuses.includes(status)) return NextResponse.json({ message: "Invalid status" }, { status: 400 });

    await connectDB();
    const order = await Order.findById(id);
    if (!order) return NextResponse.json({ message: "Order not found" }, { status: 404 });

    if (user.role !== "admin") {
      const isOwner = order.user.toString() === user._id;
      if (!isOwner) return NextResponse.json({ message: "Order not found" }, { status: 404 });
      if (status !== "cancelled" || order.status !== "pending") {
        return NextResponse.json({ message: "You can only cancel a pending order" }, { status: 400 });
      }
    }

    order.status = status;
    await order.save();
    return NextResponse.json(order);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
