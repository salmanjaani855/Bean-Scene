"use client";

import { useEffect } from "react";

// Adds the "visible" class to .reveal elements when they scroll into view (same as the old script.js)
export default function ScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          // stagger items that share a row
          const siblings = [...entry.target.parentElement.children].filter((el) => el.classList.contains("reveal"));
          entry.target.style.transitionDelay = `${Math.max(0, siblings.indexOf(entry.target)) * 0.12}s`;
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.15 }
    );

    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return null;
}
