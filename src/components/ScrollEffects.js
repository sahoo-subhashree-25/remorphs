"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    // --- Intersection Observer for Staggered One-By-One Reveal ---
    const observerOptions = {
      root: null,
      rootMargin: "0px 0px 80px 0px", // Trigger when element is within 80px of viewport bottom
      threshold: 0.01 // Trigger as soon as 1% is visible
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Fetch and observe current animation candidates
    const elements = document.querySelectorAll(".reveal-on-scroll, .reveal-container");
    elements.forEach((el) => observer.observe(el));

    // --- Bulletproof Scroll Fallback for Bottom Sections ---
    const handleScrollFallback = () => {
      const scrollPosition = window.innerHeight + window.scrollY;
      const pageHeight = document.documentElement.scrollHeight;

      // If we are close to the bottom of the page, reveal all remaining sections immediately
      if (scrollPosition >= pageHeight - 350) {
        document.querySelectorAll(".reveal-container:not(.revealed), .reveal-on-scroll:not(.revealed)").forEach((el) => {
          el.classList.add("revealed");
        });
      }
    };

    window.addEventListener("scroll", handleScrollFallback, { passive: true });

    // Periodically check for dynamically rendered elements or elements added after mount
    const interval = setInterval(() => {
      const unrevealedElements = document.querySelectorAll(".reveal-on-scroll:not(.revealed), .reveal-container:not(.revealed)");
      unrevealedElements.forEach((el) => observer.observe(el));

      // Also run the fallback check on interval in case page height shifted
      handleScrollFallback();
    }, 500);

    return () => {
      clearInterval(interval);
      window.removeEventListener("scroll", handleScrollFallback);
      elements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  return null;
}
