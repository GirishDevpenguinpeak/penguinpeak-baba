"use client";

import { useEffect, useState } from "react";

const SLIDE_INTERVAL = 5500;

const views = [
  {
    title: "Hands-on myofascial release",
    link: "Explore treatments",
    href: "#work",
    image: "hands-900.webp",
    alt: "A physical therapist providing hands-on treatment",
  },
  {
    title: "One hour with your therapist",
    link: "See what to expect",
    href: "#hour",
    image: "room-900.webp",
    alt: "A treatment room with an exercise ball and mat",
  },
  {
    title: "Brewster & Midtown Manhattan",
    link: "Find your clinic",
    href: "#visit",
    image: "door-1400.webp",
    alt: "The blue front door of the Brewster clinic",
  },
];

export default function HeroCare() {
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const rotating = !paused && !hovered && !focused;
  const view = views[selected];

  useEffect(() => {
    if (!rotating) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const timer = window.setInterval(() => {
      if (!document.hidden && !motion.matches) {
        setSelected((index) => (index + 1) % views.length);
      }
    }, SLIDE_INTERVAL);

    return () => window.clearInterval(timer);
  }, [rotating, selected]);

  return (
    <div
      className="hero-showcase"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <figure className="hero-art" id="hero-care-view">
        {views.map((option, index) => (
          <img
            className="hero-care-photo"
            key={option.image}
            src={`/assets/img/${option.image}`}
            alt={option.alt}
            aria-hidden={selected !== index}
            data-active={selected === index}
            fetchPriority={index === 0 ? "high" : "low"}
            decoding="async"
          />
        ))}
        <div className="hero-orbit" aria-hidden="true">
          <span className="hero-orbit-ring" />
          <span className="hero-orbit-ring hero-orbit-ring-alt" />
          <span className="hero-emblem" />
        </div>
        <figcaption className="photo-card">
          <div className="hero-photo-copy" aria-live={rotating ? "off" : "polite"}>
            <span key={view.title}>{view.title}</span>
            <a href={view.href}>{view.link}</a>
          </div>
          <div className="hero-photo-controls" role="group" aria-label="Banner photos">
            <button
              type="button"
              aria-label="Previous photo"
              aria-controls="hero-care-view"
              onClick={() => setSelected((index) => (index + views.length - 1) % views.length)}
            >
              <span aria-hidden="true">‹</span>
            </button>
            <button
              type="button"
              aria-label="Next photo"
              aria-controls="hero-care-view"
              onClick={() => setSelected((index) => (index + 1) % views.length)}
            >
              <span aria-hidden="true">›</span>
            </button>
            <button
              type="button"
              aria-label={paused ? "Resume photo autoplay" : "Pause photo autoplay"}
              aria-controls="hero-care-view"
              onClick={() => setPaused((value) => !value)}
            >
              <span className="hero-photo-toggle-icon" aria-hidden="true">
                {paused ? "▶" : "Ⅱ"}
              </span>
            </button>
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
