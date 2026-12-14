"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import PageHeader from "@/components/PageHeader";

// Only allow redirects inside our own site (e.g. "/cart"), never to another website
const getRedirect = () => {
  const redirect = new URLSearchParams(window.location.search).get("redirect");
  return redirect?.startsWith("/") && !redirect.startsWith("//") ? redirect : "/";
};

export default function Login() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Login user
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);

      setUser(data);
      toast.success(`Welcome back, ${data.name.split(" ")[0]}!`);
      router.push(getRedirect());
      router.refresh();
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Welcome back" subtitle="Sign in to order your favourite coffee" />
      <main className="page-body">
        <form onSubmit={handleSubmit} className="auth-card">
          <h2>Sign In</h2>
          {error && <p className="form-error">{error}</p>}
          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="Your password" value={form.password} onChange={handleChange} required />
          </label>
          <button disabled={loading} className="btn">{loading ? "Signing in..." : "Sign In"}</button>
          <p className="auth-switch">
            No account? <Link href="/signup">Sign Up</Link>
          </p>
        </form>
      </main>
    </>
  );
}
