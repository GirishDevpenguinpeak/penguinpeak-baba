import { MapPin, Phone, StarRow } from "./Icons";
import HeroCare from "./HeroCare";

const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="eyebrow">
          <MapPin /> Brewster &amp; Midtown Manhattan
        </p>
        <h1 id="hero-title">
          <span className="hero-title-line">Physical therapy</span>{" "}
          <span className="hero-title-line">
            for <em>the whole person.</em>
          </span>
        </h1>
        <p className="hero-lead">
          A full hour, one-on-one with a licensed physical therapist. Hands-on
          myofascial release and guided movement, tailored to you.
        </p>
        <div className="hero-actions">
          <a className="btn" href={JANE} target="_blank" rel="noopener">
            Book an initial evaluation
          </a>
          <a className="link-arrow" href="tel:+18459401050">
            <Phone />
            Free 15-minute phone consult
          </a>
        </div>
        <a className="hero-trust" href="#reviews">
          <StarRow className="stars" />
          <span>Read patient reviews</span>
        </a>
      </div>
      <HeroCare />
    </section>
  );
}
