import AskWPT from "@/components/AskWPT";
import FamilySection from "@/components/FamilySection";
import FasciaWeb from "@/components/FasciaWeb";
import Finale from "@/components/Finale";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import HourSection from "@/components/HourSection";
import Motion from "@/components/Motion";
import Prices from "@/components/Prices";
import Reviews from "@/components/Reviews";
import ScottSection from "@/components/ScottSection";
import VisitSection from "@/components/VisitSection";
import WorkSection from "@/components/WorkSection";

const schema = {
  "@context": "https://schema.org",
  "@type": "MedicalBusiness",
  name: "Wholistic Physical Therapy",
  url: "https://www.wholisticphysicaltherapy.com",
  telephone: "+1-845-940-1050",
  faxNumber: "+1-845-940-1051",
  email: "administrator@wholisticphysicaltherapy.com",
  medicalSpecialty: "Physiotherapy",
  description:
    "One-on-one Myofascial Release physical therapy in Brewster, NY and Midtown Manhattan, founded in 2002 by Scott van Niekerk, PT.",
  foundingDate: "2002",
  founder: {
    "@type": "Person",
    name: "Scott van Niekerk, PT",
  },
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "106",
    bestRating: "5",
  },
  location: [
    {
      "@type": "Place",
      name: "Wholistic Physical Therapy — Brewster",
      address: {
        "@type": "PostalAddress",
        streetAddress: "1591 Route 22, Building #3",
        addressLocality: "Brewster",
        addressRegion: "NY",
        postalCode: "10509",
        addressCountry: "US",
      },
      telephone: "+1-845-940-1050",
    },
    {
      "@type": "Place",
      name: "Wholistic Physical Therapy — Midtown Manhattan",
      address: {
        "@type": "PostalAddress",
        streetAddress: "18 East 41st Street, Suite 406",
        addressLocality: "New York",
        addressRegion: "NY",
        postalCode: "10017",
        addressCountry: "US",
      },
      telephone: "+1-833-255-8349",
    },
  ],
  sameAs: [
    "https://www.instagram.com/wholisticpt",
    "https://www.facebook.com/WholisticPT",
    "https://www.youtube.com/user/Wholisticvideos",
    "https://www.linkedin.com/in/scottwpt",
  ],
};

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Header />

      <main id="main">
        <Hero />
        <WorkSection />

        <section className="web" id="web" aria-labelledby="web-h">
          <div className="web-copy">
            <p className="kicker">Myofascial Release</p>
            <h2 id="web-h">
              From the toes to the top of the head, <em>one&nbsp;web</em>
            </h2>
            <p>Fascia, also called connective tissue, extends from the toes to the top of the head, throughout the body, in a continuous spider web-like fashion.</p>
            <p className="web-sweater">The “Sweater Effect”: any pulling in one place can create drag in distant&nbsp;areas.</p>
            <ol className="web-steps">
              <li><strong>Pull</strong> anywhere on the figure and watch the whole web follow.</li>
              <li><strong>Press and hold</strong> on the pull. MFR is a gentle, sustained pressure, so stay with&nbsp;it.</li>
              <li><strong>Feel it unwind</strong> as the web finds its length&nbsp;again.</li>
            </ol>
            <p className="web-own">“You always have control of this&nbsp;pressure.”</p>
          </div>
          <FasciaWeb />
        </section>

        <HourSection />
        <Reviews />
        <Prices />
        <ScottSection />
        <FamilySection />
        <VisitSection />
        <Finale />
      </main>

      <Footer />
      <AskWPT />
      <Motion />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
