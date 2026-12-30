"use client";

import { Container, Row, Col, Card } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";

export default function LaserTreatment() {
  const treatments = [
    {
      title: "Laser Hair Removal",
      img: "/images/laser-hair.jpg",
      desc: "Long-term hair reduction using advanced diode laser technology for smooth, hair-free skin.",
      highlights: [
        "Long-term hair reduction",
        "Suitable for most skin types after assessment",
        "Reduces ingrown hair",
        "Quick sessions",
      ],
      points: [
        "Suitable for face & body",
        "Targets hair follicles precisely",
        "Minimal discomfort",
        "Visible reduction in 4–6 sessions",
      ],
    },
    {
      title: "Laser Pigmentation Removal",
      img: "/images/laser-pigmentation.jpg",
      desc: "Targets melanin deposits to treat sun spots, melasma and uneven skin tone.",
      highlights: [
        "Even skin tone",
        "Reduces dark spots",
        "Improves clarity",
        "Non-invasive",
      ],
      points: [
        "Breaks down excess pigment",
        "Boosts skin brightness",
        "Precise, controlled technology",
        "Gradual natural results",
      ],
    },
    {
      title: "Laser Acne & Scar Treatment",
      img: "/images/laser-acne.jpg",
      desc: "Fractional laser therapy that reduces acne scars, open pores and active acne.",
      highlights: [
        "Scar reduction",
        "Smooth texture",
        "Collagen boost",
        "Pore tightening",
      ],
      points: [
        "Stimulates skin remodeling",
        "Reduces deep acne scars",
        "Controls oil production",
        "Improves skin surface",
      ],
    },
    {
      title: "Laser Skin Rejuvenation",
      img: "/images/laser-rejuvenation.jpg",
      desc: "Laser toning treatment to enhance glow, tighten skin and reduce early aging signs.",
      highlights: [
        "Improved skin glow",
        "Skin tightening",
        "Fine line reduction",
        "Minimal downtime",
      ],
      points: [
        "Boosts collagen production",
        "Improves skin elasticity",
        "Refines pores",
        "Enhances radiance",
      ],
    },
  ];

  return (
    <main>
      <section className="service-category-hero text-center">
        <Container>
          <span className="ds-eyebrow">Precision Technology</span>
          <h1 className="service-category-title">Laser Treatment in Nashik</h1>
          <p className="service-category-subtitle">
            Medical laser treatments at Derma Suite, Nashik for long-term hair
            reduction, pigmentation, acne scars and skin rejuvenation by Dr.
            Aditi Patil.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          {treatments.map((item, index) => (
            <Row
              key={item.title}
              className={`align-items-center g-4 mb-5 ${
                index % 2 !== 0 ? "flex-md-row-reverse" : ""
              }`}
            >
              <Col md={6}>
                <div className="service-card-img-wrap rounded-4 shadow-sm border">
                  <Image
                    src={item.img}
                    alt={item.title}
                    width={600}
                    height={375}
                    className="img-fluid"
                  />
                </div>
              </Col>

              <Col md={6}>
                <h2 className="h3 fw-bold mb-2">{item.title}</h2>
                <p style={{ color: "var(--ds-muted)" }}>{item.desc}</p>

                <div className="mb-3">
                  {item.highlights.map((h) => (
                    <span key={h} className="service-highlight-badge">
                      {h}
                    </span>
                  ))}
                </div>

                <ul className="service-category-list">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>

                <p className="mt-2 mb-0" style={{ color: "var(--ds-text)" }}>
                  <strong>Sessions Required:</strong> Typically 4–8 sessions for
                  optimal results depending on the condition and skin type.
                </p>
              </Col>
            </Row>
          ))}
        </Container>
      </section>

      <section className="py-5" style={{ background: "var(--ds-surface)" }}>
        <Container>
          <h2 className="fw-bold text-center mb-4">
            Why Choose Laser Treatments?
          </h2>
          <Row className="g-4 text-center">
            {[
              "Medical-grade laser technology",
              "Minimal discomfort",
              "No surgical procedure",
              "Quick recovery time",
              "Suitable for face & body",
              "Long-lasting results",
            ].map((b) => (
              <Col sm={6} md={4} key={b}>
                <Card className="p-3 service-info-pill-card">{b}</Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-center mb-4">Post-Laser Care</h2>
          <Row className="g-4 text-center">
            {[
              "Avoid sun exposure for 48 hours",
              "Use broad-spectrum sunscreen",
              "Do not apply harsh skincare",
              "Keep skin moisturized",
            ].map((a) => (
              <Col sm={6} lg={3} key={a}>
                <Card className="p-3 service-info-pill-card">{a}</Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="service-category-cta text-center">
        <Container>
          <h2>Get Smooth, Clear &amp; Radiant Skin</h2>
          <p>
            Book your laser consultation today and start your journey towards
            healthy, radiant skin with advanced dermatology care.
          </p>
          <Link href="/appointment" className="ds-btn-white">
            Book Appointment
          </Link>
        </Container>
      </section>
    </main>
  );
}
