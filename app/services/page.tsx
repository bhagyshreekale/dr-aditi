import Link from "next/link";
import { buildOpenGraph, createServiceSlug } from "../seo-config";

export const metadata = {
  title: "Skin & Hair Treatment Services in Nashik",
  description:
    "Explore all dermatology services at Derma Suite Nashik — chemical peels, facials, hair transplant, laser hair removal, botox, fillers, PRP, scar treatment and more by Dr. Aditi Patil.",
  keywords: [
    "dermatology services Nashik",
    "skin treatment Nashik",
    "hair treatment Nashik",
    "laser treatment Nashik",
    "cosmetic treatment Nashik",
  ],
  alternates: { canonical: "/services" },
  openGraph: buildOpenGraph({
    title: "Skin & Hair Treatment Services in Nashik",
    description:
      "Explore all dermatology services at Derma Suite Nashik — chemical peels, facials, hair transplant, laser, botox, fillers, PRP and more.",
    path: "/services",
  }),
};

export default function Services() {
  const services = [
    {
      title: "Peels",
      class: "peels",
      items: [
        "Acne peel",
        "Glow peel",
        "Party peel",
        "Yellow peel",
        "Antiaging peel",
        "Dermaplaning",
        "Phenol peel",
        "Scalp peel",
        "Body peel",
      ],
    },
    {
      title: "Facials",
      class: "facials",
      items: [
        "Cleanup",
        "Hydrafacial",
        "Medifacial",
        "Oxygenofacial",
        "Vampire (PRP) facial",
        "Fire & Ice facials",
      ],
    },
    {
      title: "Hair & Scalp",
      class: "hair",
      items: [
        "Hair transplant",
        "PRP injection",
        "GFC injection",
        "Hair Botox",
        "Micropigmentation scalp",
        "Meso hair",
      ],
    },
    {
      title: "Energy Based Devices",
      class: "energy",
      items: [
        "Q switch laser",
        "Laser hair reduction",
        "RF cautery",
        "Dermaroller",
        "Fractional CO2 laser",
        "HIFU",
        "Lipolysis",
      ],
    },
    {
      title: "Injectables",
      class: "inject",
      items: [
        "IV Glutathione",
        "Botox",
        "Mesobotox",
        "Fillers",
        "Profhilo",
        "PRP",
        "Skin boosters",
        "PDO Thread Lift",
      ],
    },
    {
      title: "Other Procedures",
      class: "other",
      items: [
        "Dermapen Microneedling",
        "Cosmetic gynecology Nonsurgical",
        "Nail surgery",
        "Dermatosurgery",
        "Old Scar treatment",
        "Skin Biopsy",
        "Ear piercing",
        "Eyebrow Microblading",
      ],
    },
  ];

  return (
    <main>
      <section className="services-banner">
        <div className="banner-overlay">
          <h1>Explore Our Services</h1>
          <p>
            Where advanced technology meets personalized skin and hair care.
          </p>
        </div>
      </section>

      <section className="services-index-section">
        <div className="services-container">
          {services.map((cat) => (
            <section key={cat.title} className={`service-column ${cat.class}`}>
              <h2>{cat.title}</h2>
              <ul>
                {cat.items.map((item) => (
                  <li key={item} className="service-item">
                    <Link href={`/services/${createServiceSlug(item)}`}>
                      <span>{item}</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
