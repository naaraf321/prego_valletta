"use client";

import { useEffect } from "react";

export default function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;

    const elements = document.querySelectorAll<HTMLElement>(".reveal,.lines,.img-reveal");
    const revealImmediately = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      || !("IntersectionObserver" in window);

    if (revealImmediately) {
      elements.forEach((element) => element.classList.add("in"));
      return () => root.classList.remove("motion-ready");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06, rootMargin: "0px 0px -4% 0px" },
    );

    // Never hide content already visible (including deep-link targets).
    const viewportHeight = window.innerHeight;
    elements.forEach((element) => {
      if (element.getBoundingClientRect().top < viewportHeight) element.classList.add("in");
      else observer.observe(element);
    });
    root.classList.add("motion-ready");

    return () => {
      observer.disconnect();
      root.classList.remove("motion-ready");
    };
  }, []);

  return null;
}
