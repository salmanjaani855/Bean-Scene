import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Subscriber from "@/models/Subscriber";

// ✅ Subscribe to the newsletter
export async function POST(request) {
  try {
    const { email } = await request.json();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email?.trim() || "")) {
      return NextResponse.json({ message: "Please enter a valid email address." }, { status: 400 });
    }

    await connectDB();
    const exists = await Subscriber.findOne({ email: email.trim().toLowerCase() });
    if (exists) return NextResponse.json({ message: "You are already subscribed!" });

    await Subscriber.create({ email: email.trim() });
    return NextResponse.json({ message: "Thanks for subscribing! Check your inbox soon." }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
