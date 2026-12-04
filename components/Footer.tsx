const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="foot-top">
        <div className="foot-brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/logo-white.png"
            width={820}
            height={312}
            alt="Wholistic Physical Therapy"
            loading="lazy"
          />
          <p>
            A sacred space that treats the entire human being. One-on-one
            physical therapy in Brewster and Midtown Manhattan since 2002.
          </p>
        </div>

        <div className="foot-col">
          <h4>Explore</h4>
          <a href="#web">The web</a>
          <a href="#hour">Your hour</a>
          <a href="#work">The work</a>
          <a href="#prices">Prices</a>
          <a href="#scott">Scott</a>
        </div>

        <div className="foot-col">
          <h4>Visit</h4>
          <span>
            1591 Route 22, Building #3
            <br />
            Brewster, NY 10509
          </span>
          <span>
            18 East 41st Street, suite 406
            <br />
            New York, NY 10017
          </span>
          <a href="tel:+18459401050">845-940-1050</a>
          <a href="mailto:administrator@wholisticphysicaltherapy.com">
            Email us
          </a>
        </div>

        <div className="foot-col">
          <h4>Connect</h4>
          <a
            href="https://wholisticphysicaltherapy.janeapp.com/"
            target="_blank"
            rel="noopener"
          >
            Book on Jane
          </a>
          <a
            href="https://www.instagram.com/wholisticpt"
            target="_blank"
            rel="noopener"
          >
            Instagram
          </a>
          <a
            href="https://www.facebook.com/WholisticPT"
            target="_blank"
            rel="noopener"
          >
            Facebook
          </a>
          <a
            href="https://www.youtube.com/user/Wholisticvideos"
            target="_blank"
            rel="noopener"
          >
            YouTube
          </a>
          <a
            href="https://www.linkedin.com/in/scottwpt"
            target="_blank"
            rel="noopener"
          >
            LinkedIn
          </a>
          <a
            href="https://www.yelp.com/biz/wholistic-physical-therapy-brewster"
            target="_blank"
            rel="noopener"
          >
            Yelp
          </a>
        </div>
      </div>

      <div className="foot-bottom">
        <p>
          © {new Date().getFullYear()} Wholistic Physical Therapy. 1591 Route 22,
          Brewster, NY 10509 · 845-940-1050
        </p>
        <p>
          <a href={JANE} target="_blank" rel="noopener">
            Book on Jane
          </a>
          {" · "}
          <a href="#main">Back to top</a>
        </p>
      </div>
    </footer>
  );
}
