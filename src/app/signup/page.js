"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import PageHeader from "@/components/PageHeader";

export default function Signup() {
  const { setUser } = useAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ Signup user
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) return setError(data.message);

      setUser(data);
      toast.success("Account created! ☕");
      router.push("/");
      router.refresh();
    } catch (err) {
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHeader title="Join Bean Scene" subtitle="Create an account and get 10% off with WELCOME10" />
      <main className="page-body">
        <form onSubmit={handleSubmit} className="auth-card">
          <h2>Sign Up</h2>
          {error && <p className="form-error">{error}</p>}
          <label>
            Name
            <input name="name" placeholder="Your name" value={form.name} onChange={handleChange} required />
          </label>
          <label>
            Email
            <input name="email" type="email" placeholder="you@example.com" value={form.email} onChange={handleChange} required />
          </label>
          <label>
            Password
            <input name="password" type="password" placeholder="At least 6 characters" minLength={6} value={form.password} onChange={handleChange} required />
          </label>
          <button disabled={loading} className="btn">{loading ? "Creating account..." : "Sign Up"}</button>
          <p className="auth-switch">
            Already have an account? <Link href="/login">Sign In</Link>
          </p>
        </form>
      </main>
    </>
  );
}
