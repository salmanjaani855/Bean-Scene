import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { connectDB } from "@/lib/db";
import User from "@/models/User";

const getSecret = () => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing in .env.local");
  return new TextEncoder().encode(process.env.JWT_SECRET);
};

// ✅ Create a token and save it in a cookie
export async function setAuthCookie(userId) {
  const token = await new SignJWT({ id: userId.toString() })
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(getSecret());

  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true, // JS in browser can't read it (safer)
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60, // 7 days (in seconds)
  });
}

// ✅ Remove the cookie (logout)
export async function clearAuthCookie() {
  const cookieStore = await cookies();
  cookieStore.delete("token");
}

// ✅ Get the logged in user, or null
export async function getUser() {
  // cookies() stays outside try/catch, Next.js needs to see it to make the page dynamic
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, getSecret());
    await connectDB();
    const user = await User.findById(payload.id).select("-password").lean();
    if (!user) return null;

    return { _id: user._id.toString(), name: user.name, email: user.email, role: user.role };
  } catch (error) {
    return null;
  }
}
