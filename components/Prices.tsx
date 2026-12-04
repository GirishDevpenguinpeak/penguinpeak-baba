const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

const appointments = [
  {
    title: "Initial Evaluation",
    description:
      "Your first visit with the Physical Therapist, to evaluate and start a plan of care towards your goals.",
    price: "$300",
    tag: "First visit",
  },
  {
    title: "1 hr Treatment",
    description:
      "An hour of 1-on-1 treatment time, for returning patients.",
    price: "$250",
  },
  {
    title: "Half Hour Treatment",
    description:
      "Often coupled with a 1 hr session, and a great duration for babies or young children.",
    price: "$125",
  },
  {
    title: "2 hr Treatment",
    description: "Two hours of 1-on-1 time with the licensed Physical Therapist.",
    price: "$500",
  },
  {
    title: "Telehealth 30' video conference",
    description:
      "A digital half-hour of 1-on-1 time with the Physical Therapist.",
    price: "$80",
  },
  {
    title: "15' Free Discovery Consult",
    description:
      "By telephone, zoom or in person, to help you decide if it will be worth your while to go forward.",
    price: "Free",
  },
];

export default function Prices() {
  return (
    <section className="prices" id="prices" aria-labelledby="prices-h">
      <div className="prices-inner">
        <div className="prices-head">
          <h2 className="display" id="prices-h">
            Appointments <em>and pricing</em>
          </h2>
          <p>
            Book one-on-one care with a licensed physical therapist through
            Jane. If you have questions before booking, start with a free
            15-minute consult.
          </p>
        </div>

        <div className="prices-list">
          <ul className="menu-list">
            {appointments.map((appointment, index) => (
              <li
                className={index === 0 ? "appt appt-featured" : "appt"}
                key={appointment.title}
              >
                <div className="appt-n">
                  {appointment.tag ? (
                    <span className="appt-tag">{appointment.tag}</span>
                  ) : null}
                  <h3>{appointment.title}</h3>
                  <p>{appointment.description}</p>
                </div>
                <div className="appt-footer">
                  <span className="appt-p">{appointment.price}</span>
                  <a
                    className="appt-b"
                    href={JANE}
                    target="_blank"
                    rel="noopener"
                    aria-label={`Book ${appointment.title} on Jane`}
                  >
                    {appointment.price === "Free" ? "Book a consult" : "Book on Jane"}
                  </a>
                </div>
              </li>
            ))}
          </ul>

          <dl className="prices-notes">
            <div>
              <dt>Insurance</dt>
              <dd>
                We are in network for Medicare and out of network for most
                other plans. We can submit your claim electronically or provide
                printed claim forms.
              </dd>
            </div>
            <div>
              <dt>Visit packages</dt>
              <dd>Ask about availability for packages of 5 or 10 visits.</dd>
            </div>
            <div>
              <dt>Cancellations</dt>
              <dd>
                Please give at least 24 hours’ notice (one business day), or
                48 hours’ notice for two-hour appointments.
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
