import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { setAuthCookie } from "@/lib/auth";
import User from "@/models/User";

// ✅ Login user
export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 });
    }

    await connectDB();
    const user = await User.findOne({ email: email.toLowerCase() });

    // same message for both cases, so nobody can check which emails exist
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 });
    }

    await setAuthCookie(user._id);
    return NextResponse.json({ _id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (error) {
    return NextResponse.json({ message: error.message }, { status: 500 });
  }
}
