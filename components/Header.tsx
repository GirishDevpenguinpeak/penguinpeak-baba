"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "./Icons";

const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

const links = [
  { id: "work", label: "Treatments" },
  { id: "web", label: "Our approach" },
  { id: "hour", label: "Your first visit" },
  { id: "prices", label: "Pricing" },
  { id: "scott", label: "Meet Scott" },
  { id: "visit", label: "Locations" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);

      const max =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      let current = "";
      for (const link of links) {
        const section = document.getElementById(link.id);
        if (section && section.getBoundingClientRect().top <= 150) {
          current = link.id;
        }
      }
      setActive(current);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 980) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      <div
        className="scroll-progress"
        style={{ transform: `scaleX(${progress})` }}
        aria-hidden="true"
      />

      <header className={`site-head${scrolled ? " is-scrolled" : ""}`}>
        <div className="head-inner">
          <a className="brand" href="#main" aria-label="Wholistic Physical Therapy, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/logo-ink.png"
              width={820}
              height={312}
              alt="Wholistic Physical Therapy"
            />
          </a>

          <nav
            className={`nav-main${open ? " open" : ""}`}
            id="nav"
            aria-label="Main"
          >
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={active === link.id ? "is-active" : undefined}
                aria-current={active === link.id ? "true" : undefined}
                onClick={() => setOpen(false)}
              >
                {link.label}
              </a>
            ))}

            <div className="nav-mobile-meta">
              <a href="tel:+18459401050">Call 845-940-1050</a>
              <a href="sms:+18332558349">Text 833 255-8349</a>
            </div>
          </nav>

          <div className="head-actions">
            <a className="head-call" href="tel:+18459401050">
              <Phone />
              845-940-1050
            </a>
            <a
              className="btn btn-sm"
              href={JANE}
              target="_blank"
              rel="noopener"
              onClick={() => setOpen(false)}
            >
              Book on Jane
              <span className="arr">
                <ArrowRight size={12} />
              </span>
            </a>
          </div>

          <button
            className="menu-btn"
            type="button"
            aria-expanded={open}
            aria-controls="nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-lines" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>
    </>
  );
}
