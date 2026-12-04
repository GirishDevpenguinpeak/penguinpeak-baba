"use client";

import { useEffect, useRef, useState } from "react";
import { StarRow } from "./Icons";

const reviews = [
  {
    quote:
      "This practice has very knowledgeable and care-giving Physical Therapists, an excellent staff, and a welcoming space.",
    by: "Mary Ann W., New York, NY",
  },
  {
    quote:
      "The atmosphere felt calm and professional from the moment I walked inside.",
    by: "Hubbell Larios, Google",
  },
  {
    quote:
      "Scott and his team are the best at what they do and go above and beyond.",
    by: "Jay, Athletic Director, Trinity Pawling School",
  },
];

function getSliderLayout(track: HTMLDivElement) {
  const [first, second] = Array.from(track.children);
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  const visible = Number(getComputedStyle(track).getPropertyValue("--reviews-visible"));
  return { step, visible, last: reviews.length - visible };
}

export default function Reviews() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(3);
  const [desktopStart, setDesktopStart] = useState(0);
  const destination = useRef<number | null>(null);
  const displayReviews = visible === reviews.length
    ? [...reviews.slice(desktopStart), ...reviews.slice(0, desktopStart)]
    : reviews;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function measure(track: HTMLDivElement) {
      const { step, visible, last } = getSliderLayout(track);
      destination.current = null;
      setVisible(visible);
      setActive(step > 0 ? Math.min(last, Math.round(track.scrollLeft / step)) : 0);
    }

    measure(track);
    const observer = new ResizeObserver(() => measure(track));
    observer.observe(track);
    return () => observer.disconnect();
  }, []);

  function showReview(direction: number) {
    const track = trackRef.current;
    if (!track) return;

    const { step, last } = getSliderLayout(track);
    if (last === 0) {
      setDesktopStart((start) => (start + direction + reviews.length) % reviews.length);
      return;
    }

    const stops = last + 1;
    const index = ((destination.current ?? active) + direction + stops) % stops;
    destination.current = index;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: step * index, behavior: reduced ? "instant" : "smooth" });
  }

  return (
    <section className="reviews" id="reviews" aria-labelledby="reviews-heading">
      <div className="reviews-inner">
        <div className="reviews-heading">
          <h2 className="display" id="reviews-heading">
            What our <em>patients say</em>
          </h2>
          <div className="reviews-score">
            <strong className="big">5.0</strong>
            <div>
              <StarRow className="stars" />
              <p>Google rating from 106 reviews</p>
            </div>
          </div>
        </div>

        <div
          className="reviews-list"
          id="review-slides"
          ref={trackRef}
          onPointerDown={() => { destination.current = null; }}
          onScroll={(event) => {
            const track = event.currentTarget;
            const { step, last } = getSliderLayout(track);
            if (step <= 0) return;
            const position = track.scrollLeft / step;
            const index = Math.max(0, Math.min(last, Math.round(position)));
            setActive(index);
            if (Math.abs(position - (destination.current ?? index)) < .01) {
              destination.current = null;
            }
          }}
        >
          {displayReviews.map((review) => (
            <figure className="review" key={review.by}>
              <span className="q-mark" aria-hidden="true">
                “
              </span>
              <blockquote>{review.quote}</blockquote>
              <figcaption>{review.by}</figcaption>
            </figure>
          ))}
        </div>
        <div className="reviews-controls" role="group" aria-label="Review slider controls">
          <button type="button" aria-label="Previous review" aria-controls="review-slides" onClick={() => showReview(-1)}>
            <span aria-hidden="true">‹</span>
          </button>
          <span className="reviews-position" aria-live="polite" aria-atomic="true">
            {visible === reviews.length
              ? `${reviews.length} reviews`
              : `${active + 1}${visible > 1 ? `–${Math.min(active + visible, reviews.length)}` : ""} of ${reviews.length}`}
          </span>
          <button type="button" aria-label="Next review" aria-controls="review-slides" onClick={() => showReview(1)}>
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  );
}
