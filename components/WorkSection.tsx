const services = [
  {
    title: "CranioSacral Therapy",
    text: "Gentle and hands-on. We view CST simply as Myofascial Release within the CranioSacral System.",
  },
  {
    title: "Visceral Manipulation",
    text: "Gentle, specifically placed manual forces that encourage normal mobility and inherent tissue motion.",
  },
  {
    title: "McKenzie Protocol",
    text: "A system of mechanical evaluation for the back and neck, with thorough education and self-management.",
  },
  {
    title: "Therapeutic Exercise",
    text: "Specific home exercises with diagrams, from the foam roller to the Theracane, shown to you first.",
  },
  {
    title: "Massage Therapy",
    text: "Licensed Massage Therapy: Swedish, deep tissue and sports massage alongside your physical therapy.",
  },
  {
    title: "Yoga Classes",
    text: "Once a week, a small, highly customized group. Ask the front desk to reserve your mat space!",
  },
  {
    title: "Whole Food Nutrition Support",
    text: "Scott's guide to whole food, plant-passionate eating, and Juice Plus+: 30 different raw foods in capsule form.",
    link: {
      href: "https://vanniekerk.juiceplus.com/us/en-us",
      label: "Scott's Juice Plus+ page",
    },
  },
];

export default function WorkSection() {
  return (
    <section className="work" id="work" aria-labelledby="work-h">
      <div className="work-head">
        <div>
          <p className="kicker">
            Treatments
          </p>
          <h2 className="display" id="work-h">
            Hands-on care and <em>guided movement</em>
          </h2>
        </div>
        <p>
          Scott taught Barnes MFR Seminars nationwide for over a decade, and
          still leads study groups for therapists in Brewster and NYC. Every
          therapist here is trained in myofascial release, and each has their own
          special way of working with you.
        </p>
      </div>

      <article className="work-feature" aria-labelledby="work-feature-title">
        <div className="work-feature-photo">
          <img
            src="/assets/img/hands-900.webp"
            width={900}
            height={687}
            alt="A therapist providing hands-on myofascial release"
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="work-feature-copy">
          <h3 id="work-feature-title">Myofascial Release</h3>
          <p>
            A mild form of stretching and balancing, from gentle pressure to
            deep pressure when it is appropriate.
          </p>
          <a href="#web">Explore the interactive fascia web</a>
        </div>
      </article>

      <dl className="services">
        {services.map((service) => (
          <div
            className="svc"
            key={service.title}
          >
            <dt>{service.title}</dt>
            <dd>
              {service.text}
              {service.link ? (
                <>
                  {" "}
                  <a href={service.link.href} target="_blank" rel="noopener">
                    {service.link.label}
                  </a>
                </>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
