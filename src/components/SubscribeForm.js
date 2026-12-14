"use client";

import { useState } from "react";

export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [invalid, setInvalid] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Send email to /api/subscribe
  const handleSubmit = async (e) => {
    e.preventDefault();
    setInvalid(false);
    setLoading(true);
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setTimeout(() => setInvalid(true), 10); // tiny delay so the shake animation replays
        setMsg(data.message);
        return;
      }
      setMsg(data.message);
      setEmail("");
    } catch (err) {
      setMsg("Something went wrong, please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="subscribe" id="subscribe">
      <img className="sub-cup sub-cup-left" src="/images/cup-splash.png" alt="" aria-hidden="true" />
      <img className="sub-cup sub-cup-right" src="/images/cup-splash.png" alt="" aria-hidden="true" />
      <div className="container subscribe-inner reveal">
        <h2>Subscribe to get the Latest News</h2>
        <p>Don’t miss out on our latest news, updates, tips and special offers</p>
        <form className="sub-form" onSubmit={handleSubmit} noValidate>
          <input
            type="email"
            placeholder="Enter your mail"
            aria-label="Email address"
            value={email}
            className={invalid ? "invalid" : ""}
            onChange={(e) => {
              setEmail(e.target.value);
              setInvalid(false);
              setMsg("");
            }}
          />
          <button type="submit" disabled={loading}>{loading ? "..." : "Subscribe"}</button>
        </form>
        <p className="sub-msg" aria-live="polite">{msg}</p>
      </div>
    </section>
  );
}
