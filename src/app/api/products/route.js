import { NextResponse } from "next/server";
import { seedData } from "@/lib/seed";
import Product from "@/models/Product";

// ✅ Get all products
export async function GET() {
  try {
    await seedData();
    const products = await Product.find().sort({ createdAt: 1 });
    return NextResponse.json(products);
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
