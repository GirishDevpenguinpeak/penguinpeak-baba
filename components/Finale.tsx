import { Phone } from "./Icons";

const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

export default function Finale() {
  return (
    <section className="finale" aria-labelledby="finale-h">
      <div className="finale-heading">
        <p className="kicker" data-reveal>Appointments</p>
        <h2 id="finale-h" data-reveal>
          Make time for <em>yourself.</em>
        </h2>
      </div>
      <div className="finale-booking" data-reveal>
        <p>
          Book your initial evaluation in Brewster or Midtown Manhattan, or
          call us to find a time that works for you.
        </p>
        <div className="finale-actions">
          <a className="btn" href={JANE} target="_blank" rel="noopener">
            Book an initial evaluation
          </a>
          <a className="link-arrow" href="tel:+18459401050">
            <Phone />
            845-940-1050
          </a>
        </div>
      </div>
    </section>
  );
}
