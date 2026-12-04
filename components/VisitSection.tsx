import { MapPin } from "./Icons";

const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

const places = [
  {
    name: "Brewster",
    address: (
      <>
        1591 Route 22, Building #3
        <br />
        Brewster, NY 10509
      </>
    ),
    directions:
      "https://maps.google.com/?q=Wholistic+Physical+Therapy+1591+Route+22+Brewster+NY",
  },
  {
    name: "Midtown Manhattan",
    address: (
      <>
        18 East 41st Street, suite 406
        <br />
        Between Madison and 5th Ave
        <br />
        New York, NY 10017
      </>
    ),
    directions:
      "https://maps.google.com/?q=18+East+41st+Street+New+York+NY+10017",
  },
];

export default function VisitSection() {
  return (
    <section className="visit" id="visit" aria-labelledby="visit-h">
      <h2 className="display" id="visit-h">Find your <em>clinic</em></h2>
      <div className="visit-layout">
        <figure className="visit-photo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/building-2000.webp"
            width={2000}
            height={1500}
            alt="The yellow clapboard building of Wholistic Physical Therapy under tall trees on Route 22"
            loading="lazy"
          />
          <figcaption>Brewster clinic</figcaption>
        </figure>

        <div className="places">
          {places.map((place) => (
            <article className="place" key={place.name}>
              <span className="place-icon"><MapPin size={20} /></span>
              <div>
                <h3>{place.name}</h3>
                <address>{place.address}</address>
                <a
                  href={place.directions}
                  target="_blank"
                  rel="noopener"
                  aria-label={`Get directions to ${place.name}`}
                >
                  Get directions
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="visit-contact">
        <div>
          <h3>Contact the clinic</h3>
          <ul className="lines">
            <li>
              <span>Call</span>
              <a href="tel:+18459401050">845-940-1050</a>
            </li>
            <li>
              <span>Text</span>
              <a href="sms:+18332558349">833 255-8349</a>
            </li>
            <li>
              <span>Email</span>
              <a href="mailto:administrator@wholisticphysicaltherapy.com">
                administrator@wholisticphysicaltherapy.com
              </a>
            </li>
            <li>
              <span>Fax</span>
              <span>845-940-1051</span>
            </li>
          </ul>
        </div>

        <div className="visit-more">
          <a
            className="btn"
            href={JANE}
            target="_blank"
            rel="noopener"
          >
            Book on Jane
          </a>
          <a
            className="plain"
            href="https://www.wholisticphysicaltherapy.com/pay/"
            target="_blank"
            rel="noopener"
          >
            Settle a balance
          </a>
        </div>
      </div>
    </section>
  );
}
