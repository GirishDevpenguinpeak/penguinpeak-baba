"use client";

import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    if (!("IntersectionObserver" in window)) return;

    const belowFold = elements.filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight,
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.remove("will-reveal");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0, rootMargin: "0px 0px -6% 0px" },
    );

    belowFold.forEach((element) => {
      element.classList.add("will-reveal");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      belowFold.forEach((element) => element.classList.remove("will-reveal"));
    };
  }, []);

  return null;
}
