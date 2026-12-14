import { NextResponse } from "next/server";
import { getUser } from "@/lib/auth";

// ✅ Get logged in user
export async function GET() {
  const user = await getUser();
  if (!user) return NextResponse.json({ message: "Not authorized" }, { status: 401 });
  return NextResponse.json(user);
}
