export default function HourSection() {
  return (
    <section className="hour" id="hour" aria-labelledby="hour-h">
      <div className="hour-top">
        <div className="hour-media">
          <figure className="hour-room">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/img/room-1600.webp"
              width={1600}
              height={1200}
              alt="The movement room at Wholistic Physical Therapy, sun through the window onto a green ball and a blue mat, autumn maples outside"
              loading="lazy"
            />
          </figure>

          <span className="hour-stamp">60 min · one-on-one</span>
        </div>

        <div className="hour-copy">
          <p className="kicker">
            Your first visit
          </p>
          <h2 className="display" id="hour-h">
            A full hour <em>for you.</em>
          </h2>
          <p className="lead">
            One-on-one time with your physical therapist to discuss your goals,
            ask questions and receive hands-on care.
          </p>
          <p>
            Your therapist sets aside the full hour for you. After your session,
            you can ask for moist heat or take a few quiet minutes in the room.
          </p>

          <h3 className="hour-checklist-title">Before you arrive</h3>
          <ul className="bring">
            <li>
              <span>
                <strong>Bring</strong> your insurance card, and your
                prescription for physical therapy if you have one.
              </span>
            </li>
            <li>
              <span>
                <strong>Wear</strong> what you are comfortable in. A tank top
                and shorts are fine, and we supply shorts or gowns for those who
                need them.
              </span>
            </li>
            <li>
              <span>
                <strong>Save 15&apos;</strong> by completing the{" "}
                <a
                  href="https://www.wholisticphysicaltherapy.com/wp-content/uploads/2020/12/Intake-Package-WPT-ALL-IN-ONE-PRINT-1.pdf"
                  target="_blank"
                  rel="noopener"
                >
                  New Patient Packet
                </a>{" "}
                at home, or arrive 15 minutes early and fill it out with us.
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="hour-strip">
        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/steps-1100.webp"
            width={1100}
            height={1467}
            alt="Stone steps with planters of flowers up to the side entrance"
            loading="lazy"
          />
          <figcaption>Side entrance</figcaption>
        </figure>

        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/serenity-640.webp"
            width={640}
            height={480}
            alt="A wooden Serenity plaque on a treatment room door"
            loading="lazy"
          />
          <figcaption>Treatment room</figcaption>
        </figure>

        <figure>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/img/waiting-640.webp"
            width={640}
            height={480}
            alt="The waiting room with red chairs, plants and a painting"
            loading="lazy"
          />
          <figcaption>Waiting room</figcaption>
        </figure>
      </div>
    </section>
  );
}
