import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getUser } from "@/lib/auth";
import { applyCoupon } from "@/lib/coupon";
import Product from "@/models/Product";
import Coupon from "@/models/Coupon";
import Order from "@/models/Order";

const round = (num) => Math.round(num * 100) / 100;

// ✅ Get my orders
export async function GET() {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ message: "Please login first" }, { status: 401 });

    await connectDB();
    const orders = await Order.find({ user: user._id }).sort({ createdAt: -1 });
    return NextResponse.json(orders);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}

// ✅ Place an order
export async function POST(request) {
  try {
    const user = await getUser();
    if (!user) return NextResponse.json({ message: "Please login first" }, { status: 401 });

    const { items, couponCode, address, phone } = await request.json();

    if (!Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ message: "Your cart is empty" }, { status: 400 });
    }
    if (!address?.trim() || !phone?.trim()) {
      return NextResponse.json({ message: "Address and phone are required" }, { status: 400 });
    }

    await connectDB();

    // Prices come from the database, NOT from the browser (a user could edit those)
    const ids = items.map((item) => item.productId).filter((id) => mongoose.isValidObjectId(id));
    const products = await Product.find({ _id: { $in: ids } });

    const orderItems = [];
    for (const item of items) {
      const product = products.find((p) => p._id.toString() === item.productId);
      if (!product) return NextResponse.json({ message: "A product in your cart no longer exists" }, { status: 400 });

      const qty = Math.floor(Number(item.qty));
      if (!qty || qty < 1 || qty > 50) {
        return NextResponse.json({ message: "Quantity must be between 1 and 50" }, { status: 400 });
      }

      orderItems.push({ product: product._id, name: product.name, image: product.image, price: product.price, qty });
    }

    const subtotal = round(orderItems.reduce((sum, item) => sum + item.price * item.qty, 0));

    // Check the coupon again on the server
    let discount = 0;
    let code = "";
    if (couponCode) {
      const result = await applyCoupon(couponCode, subtotal);
      if (result.error) return NextResponse.json({ message: result.error }, { status: 400 });
      discount = result.discount;
      code = result.coupon.code;
    }

    const order = await Order.create({
      user: user._id,
      items: orderItems,
      subtotal,
      discount,
      couponCode: code,
      total: round(subtotal - discount),
      address: address.trim(),
      phone: phone.trim(),
    });

    if (code) await Coupon.updateOne({ code }, { $inc: { usedCount: 1 } });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
