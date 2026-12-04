"use client";

import { useEffect, useRef, useState } from "react";

export default function ScottFilm() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPaused = useRef(false);
  const [paused, setPaused] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sync = () => setPaused(video.paused);
    const attemptPlay = () => {
      const result = video.play();
      if (result && typeof result.catch === "function") {
        result.catch(() => setPaused(true));
      }
    };

    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    attemptPlay();
    sync();

    let observer: IntersectionObserver | null = null;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!userPaused.current) attemptPlay();
            } else {
              video.pause();
            }
          });
        },
        { threshold: 0.25 },
      );
      observer.observe(video);
    }

    return () => {
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
      observer?.disconnect();
    };
  }, []);

  const toggle = () => {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      userPaused.current = false;
      const result = video.play();
      if (result && typeof result.catch === "function") {
        result.catch(() => setPaused(true));
      }
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  return (
    <figure className="scott-film">
      <div className="scott-film-frame">
        <video
          ref={videoRef}
          src="/assets/video/mornings.mp4"
          poster="/assets/video/mornings.jpg"
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label="Scott's morning walk in Brewster: frost on the meadow, sunrise behind the trees and the full moon"
        />
        <button
          className="film-toggle"
          type="button"
          aria-label={paused ? "Play the film" : "Pause the film"}
          onClick={toggle}
        >
          {paused ? (
            <span className="i-play" aria-hidden="true" />
          ) : (
            <span className="i-pause" aria-hidden="true" />
          )}
        </button>
      </div>
      <figcaption>
        “Gorgeous morning.” Scott&apos;s dog walk, Brewster, November.
      </figcaption>
    </figure>
  );
}
