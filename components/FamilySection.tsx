const family = [
  {
    name: "Luanne Sforza",
    role: "PT, CGFP",
    image: "/assets/img/luanne-640.webp",
    bio: "More than 40 years as a physical therapist, and a guild certified Feldenkrais® practitioner. “Improve Your Life With Movement!”",
  },
  {
    name: "Steven Korwatch",
    role: "Receptionist",
    image: "/assets/img/steven-640.webp",
    bio: "The friendly voice at the front desk, keeping the day calm and on time from the moment you arrive.",
  },
  {
    name: "Donna Andrews",
    role: "Receptionist",
    image: "/assets/img/donna-640.webp",
    bio: "Here for the details — scheduling, insurance questions, and making sure your visit starts easily.",
  },
];

export default function FamilySection() {
  return (
    <section className="family" aria-labelledby="family-h">
      <div className="family-head">
        <h2 className="display" id="family-h">Meet the <em>WPT team</em></h2>
        <p>Get to know the people you’ll meet at the clinic.</p>
      </div>

      <ul className="team">
        {family.map((person) => (
          <li className="mate" key={person.name}>
            <div className="mate-img">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.image}
                width={640}
                height={853}
                alt={person.name}
                loading="lazy"
              />
            </div>
            <div className="mate-body">
              <h3>{person.name}</h3>
              <span className="role">{person.role}</span>
              <p>{person.bio}</p>
            </div>
          </li>
        ))}
      </ul>

      <div className="family-note">
        <p><strong>Billing</strong> Tim and Aman can help with billing questions.</p>
        <figure>
          <blockquote>
            “His staff of Donna and Stephen also do a great job dealing with
            billing and appointments.”
          </blockquote>
          <figcaption>Arthur Campbell, Google</figcaption>
        </figure>
      </div>
    </section>
  );
}
