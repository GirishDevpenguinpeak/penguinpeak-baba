import ScottFilm from "./ScottFilm";

export default function ScottSection() {
  return (
    <section className="scott" id="scott" aria-labelledby="scott-h">
      <div className="scott-inner">
        <div className="scott-profile">
          <figure className="scott-portrait">
            <img
              src="/assets/img/scott-224.webp"
              width={224}
              height={344}
              alt="Scott van Niekerk, PT"
              loading="lazy"
              decoding="async"
            />
          </figure>

          <div className="scott-copy">
            <p className="kicker">Physical Therapy Director and Founder</p>
            <h2 className="display" id="scott-h">Scott van Niekerk, <em>PT</em></h2>
            <p className="lead">
              Scott founded Wholistic Physical Therapy in 2002 around a
              whole-person approach to care.
            </p>
            <p>
              Raised near Lake Kariba in Zimbabwe, Scott earned his physical
              therapy degree from the University of Cape Town in 1995. He moved
              to the United States to train with John Barnes and went on to teach
              Myofascial Release seminars nationwide.
            </p>
            <p>
              Outside the clinic, Scott enjoys yoga, meditation, hiking and
              walking his two dogs. He has four children and is a second-degree
              black belt in karate.
            </p>
          </div>
        </div>

        <div className="scott-story">
          <blockquote>
            “A treatment with Scott can feel like a healing journey back to
            your Self, a safe place of balance.”
          </blockquote>
          <ScottFilm />
        </div>
      </div>
    </section>
  );
}
