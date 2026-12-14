"use client";

import { useEffect, useState } from "react";

const reviews = [
  {
    text: "I order from Bean Scene almost every morning. The cappuccino is always rich and smooth, the order is ready when I arrive, and the online cart makes it so easy to grab coffee for the whole team in one go.",
    name: "Jonny Thomas",
    role: "Project Manager",
  },
  {
    text: "The best espresso I have had outside of Italy. Bean Scene has become part of my morning routine – the baristas remember my order, the beans are always fresh and the atmosphere is perfect for getting work done before the office opens.",
    name: "Daniel Reyes",
    role: "Software Engineer",
  },
  {
    text: "Their chai latte is unreal. I tried every coffee shop in the area and nothing comes close. Friendly staff, fair prices and a cup that genuinely makes my day better. I recommend Bean Scene to everyone I know.",
    name: "Marco Santos",
    role: "Product Designer",
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const [leaving, setLeaving] = useState(null);
  const [bump, setBump] = useState(0); // changing the avatar's key replays its animation

  // ✅ Go to a slide (wraps around at both ends)
  const goTo = (index) => {
    setLeaving(current);
    setCurrent((index + reviews.length) % reviews.length);
    setBump((b) => b + 1);
    setTimeout(() => setLeaving(null), 600);
  };

  // ✅ Autoplay every 6s (restarts whenever the slide changes, so clicks reset the timer)
  useEffect(() => {
    const timer = setInterval(() => goTo(current + 1), 6000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="feedback">
      <img className="splash splash-fb-right" src="/images/splash.png" alt="" aria-hidden="true" />
      <img className="splash splash-fb-left" src="/images/splash.png" alt="" aria-hidden="true" />
      <div className="container">
        <h2 className="section-title center reveal">Our coffee perfection feedback</h2>
        <p className="section-sub reveal">Our customers has amazing things to say about us</p>
        <div className="fb-wrap reveal">
          <button className="fb-arrow fb-prev" aria-label="Previous review" onClick={() => goTo(current - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M19 12H5M11 6l-6 6 6 6" /></svg>
          </button>
          <div className="fb-card">
            <svg className="fb-quote" viewBox="0 0 92 64" aria-hidden="true"><path fill="currentColor" d="M20 64C9 64 0 55.5 0 43.5 0 22 16 6 36 0l3 6C27 11 20 20 19 29c1-.3 2.2-.5 3.5-.5C33 28.5 40 35.5 40 46c0 10.5-8.6 18-20 18zm51 0c-11 0-20-8.5-20-20.5C51 22 67 6 87 0l3 6c-12 5-19 14-20 23 1-.3 2.2-.5 3.5-.5C84 28.5 91 35.5 91 46c0 10.5-8.6 18-20 18z" /></svg>
            <div className="fb-slides">
              {reviews.map((review, i) => (
                <div key={review.name} className={`fb-slide ${i === current ? "active" : ""} ${i === leaving ? "leaving" : ""}`}>
                  <p>{review.text}</p>
                  <h3>{review.name}</h3>
                  <span>{review.role}</span>
                </div>
              ))}
            </div>
            <img key={bump} className={`fb-avatar ${bump ? "bump" : ""}`} src="/images/avatar.jpg" alt="Customer photo" />
          </div>
          <button className="fb-arrow fb-next" aria-label="Next review" onClick={() => goTo(current + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>
      </div>
    </section>
  );
}
