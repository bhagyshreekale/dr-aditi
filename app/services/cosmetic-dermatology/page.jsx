"use client";

import { Container, Row, Col, Card } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";

export default function CosmeticDermatology() {
  const services = [
    {
      title: "Botox & Dermal Fillers",
      img: "/images/services/Botox-derma.webp",
      desc: "Non-surgical injectable treatments that relax dynamic wrinkles and restore facial volume for a smoother, youthful look.",
      highlights: [
        "15–30 min procedure",
        "Minimal downtime",
        "Effects typically appear in 3–5 days",
        "Lasts 4–6 months",
      ],
      points: [
        "Softens forehead lines, frown lines & crow’s feet",
        "Enhances lips, cheeks & jawline contour",
        "Reduces under-eye hollowness",
        "Prevents new wrinkle formation",
      ],
    },
    {
      title: "Chemical Peels",
      img: "/images/services/chemical-peel.webp",
      desc: "Dermatologist-grade exfoliation that removes dead skin layers, treats pigmentation and improves acne scars.",
      highlights: [
        "Brighter skin tone",
        "Controls acne",
        "Minimal downtime",
        "Suitable for most skin types after assessment",
      ],
      points: [
        "Improves tanning & melasma",
        "Refines pores & texture",
        "Stimulates collagen production",
        "Boosts skincare absorption",
      ],
    },
    {
      title: "Skin Rejuvenation",
      img: "/images/services/skin-rejuvenation.webp",
      desc: "Advanced treatments like PRP, medi-facials and laser toning to hydrate, repair and renew damaged skin.",
      highlights: [
        "Deep hydration",
        "Collagen boost",
        "Fresh glow",
        "Reduces dullness",
      ],
      points: [
        "Improves elasticity & firmness",
        "Restores natural radiance",
        "Reduces fine lines",
        "Improves skin texture",
      ],
    },
    {
      title: "Anti-aging Solutions",
      img: "/images/services/anti.webp",
      desc: "Customized anti-aging protocols combining injectables, peels and skin boosters for long-term youthful skin.",
      highlights: [
        "Skin tightening",
        "Wrinkle reduction",
        "Prevents aging signs",
        "Gradual improvement",
      ],
      points: [
        "Stimulates natural collagen",
        "Improves skin firmness",
        "Lifts sagging areas",
        "Maintains skin quality over time",
      ],
    },
  ];

  return (
    <main>
      <section className="service-category-hero text-center">
        <Container>
          <span className="ds-eyebrow">Aesthetic Care</span>
          <h1 className="service-category-title">
            Cosmetic Dermatology in Nashik
          </h1>
          <p className="service-category-subtitle">
            Aesthetic dermatology treatments at Derma Suite, Nashik — Botox,
            fillers, chemical peels and anti-aging care by Dr. Aditi Patil.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          {services.map((service, index) => (
            <Row
              key={service.title}
              className={`align-items-center g-4 mb-5 ${
                index % 2 !== 0 ? "flex-md-row-reverse" : ""
              }`}
            >
              <Col md={6}>
                <div className="service-card-img-wrap rounded-4 shadow-sm border">
                  <Image
                    src={service.img}
                    alt={service.title}
                    width={600}
                    height={375}
                    className="img-fluid"
                  />
                </div>
              </Col>

              <Col md={6}>
                <h2 className="h3 fw-bold mb-2">{service.title}</h2>
                <p style={{ color: "var(--ds-muted)" }}>{service.desc}</p>

                <div className="mb-3">
                  {service.highlights.map((item) => (
                    <span key={item} className="service-highlight-badge">
                      {item}
                    </span>
                  ))}
                </div>

                <ul className="service-category-list">
                  {service.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>

                <p className="mt-2 mb-0" style={{ color: "var(--ds-text)" }}>
                  <strong>Results:</strong> Gradual improvement with collagen
                  stimulation and natural-looking enhancement. Individual
                  results vary.
                </p>
              </Col>
            </Row>
          ))}
        </Container>
      </section>

      <section className="py-5" style={{ background: "var(--ds-surface)" }}>
        <Container>
          <h2 className="fw-bold text-center mb-4">Post-Treatment Care</h2>
          <Row className="g-4 text-center">
            {[
              "Avoid sun exposure for 48 hours",
              "Use dermatologist-recommended sunscreen",
              "Follow prescribed skincare routine",
              "Stay hydrated for better healing",
            ].map((item) => (
              <Col sm={6} lg={3} key={item}>
                <Card className="p-3 service-info-pill-card">{item}</Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="service-category-cta text-center">
        <Container>
          <h2>Enhance Your Natural Beauty</h2>
          <p>
            Book your personalized cosmetic consultation today and achieve
            healthy, glowing, youthful skin.
          </p>
          <Link href="/appointment" className="ds-btn-white">
            Book Appointment
          </Link>
        </Container>
      </section>
    </main>
  );
}
