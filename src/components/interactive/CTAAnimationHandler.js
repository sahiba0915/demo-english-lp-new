"use client";

import { useEffect } from "react";

export default function CTAAnimationHandler() {
  useEffect(() => {
    // Defer button animations to reduce initial blocking
    const timeoutId = setTimeout(() => {
      // Animate all book buttons when they come into view
      const buttons = Array.from(document.querySelectorAll(".book-btn"));
      if (buttons.length === 0) return;

      const activeTimeouts = new WeakMap();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target;
            if (entry.isIntersecting) {
              // Apply animation class
              el.classList.add("animate-float-lr");

              // Remove after 20 seconds (matching original behavior)
              const prev = activeTimeouts.get(el);
              if (prev) clearTimeout(prev);
              const t = setTimeout(() => {
                el.classList.remove("animate-float-lr");
              }, 20000);
              activeTimeouts.set(el, t);
            }
          });
        },
        { threshold: 0.5 }
      );

      buttons.forEach((btn) => observer.observe(btn));

      return () => {
        buttons.forEach((btn) => observer.unobserve(btn));
        activeTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
      };
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  return null;
}


