"use client";

import { Container, Row, Col, Card } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";

export default function SurgicalDermatology() {
  const procedures = [
    {
      title: "Mole & Wart Removal",
      img: "/images/mole-removal.jpg",
      desc: "Removal of moles, warts and skin tags using radiofrequency, cautery or excision.",
      points: [
        "Quick OPD procedure",
        "Minimal bleeding",
        "Minimal scarring",
        "Same-day discharge",
      ],
    },
    {
      title: "Skin Biopsy",
      img: "/images/skin-biopsy.jpg",
      desc: "Diagnostic procedure to evaluate suspicious skin lesions, rashes or growths.",
      points: [
        "Performed under local anesthesia",
        "Accurate diagnosis",
        "Minimal discomfort",
        "Essential for chronic skin diseases",
      ],
    },
    {
      title: "Cyst & Lipoma Removal",
      img: "/images/lipoma.jpg",
      desc: "Minor surgical excision of benign cysts and lipomas with proper closure techniques.",
      points: [
        "Complete removal of lesion",
        "Low recurrence rate",
        "Cosmetic suturing",
        "Fast healing",
      ],
    },
    {
      title: "Nail Surgery",
      img: "/images/nail-surgery.jpg",
      desc: "Treatment for ingrown nails, nail infections and nail deformities.",
      points: [
        "Pain relief from ingrown nail",
        "Surgical correction option",
        "Prevents infection spread",
        "Quick recovery",
      ],
    },
    {
      title: "Keloid & Scar Revision",
      img: "/images/keloid.jpg",
      desc: "Combination of surgical removal with injections or laser for raised scars and keloids.",
      points: [
        "Reduces scar thickness",
        "Improves appearance",
        "Prevents recurrence",
        "Enhances skin texture",
      ],
    },
    {
      title: "Vitiligo Surgery (Grafting)",
      img: "/images/vitiligo-surgery.jpg",
      desc: "Advanced grafting techniques for stable vitiligo patches to restore pigmentation.",
      points: [
        "For stable vitiligo only",
        "Aims for a natural colour match",
        "Aims for lasting repigmentation",
        "Performed by a qualified doctor",
      ],
    },
  ];

  return (
    <main>
      <section className="service-category-hero text-center">
        <Container>
          <span className="ds-eyebrow">Minor OT Procedures</span>
          <h1 className="service-category-title">Dermatosurgery in Nashik</h1>
          <p className="service-category-subtitle">
            Minor skin surgery at Derma Suite, Nashik — mole &amp; wart removal,
            nail surgery, scar revision and vitiligo grafting by Dr. Aditi
            Patil.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="g-4">
            {procedures.map((item) => (
              <Col md={6} lg={4} key={item.title}>
                <Card className="h-100 service-category-card">
                  <div className="service-card-img-wrap">
                    <Image
                      src={item.img}
                      alt={item.title}
                      width={480}
                      height={300}
                    />
                  </div>
                  <Card.Body className="p-4">
                    <h2 className="h5 fw-bold mb-2">{item.title}</h2>
                    <p style={{ color: "var(--ds-muted)" }}>{item.desc}</p>
                    <ul className="service-category-list mb-0">
                      {item.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5" style={{ background: "var(--ds-surface)" }}>
        <Container>
          <h2 className="fw-bold text-center mb-4">Safety &amp; Surgical Care</h2>
          <Row className="g-4 text-center">
            {[
              "Sterile minor OT setup",
              "Local anesthesia procedures",
              "Minimal pain & bleeding",
              "Cosmetic suturing techniques",
              "Post-procedure dressing care",
              "Regular follow-up for healing",
            ].map((item) => (
              <Col sm={6} md={4} key={item}>
                <Card className="p-3 service-info-pill-card">{item}</Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-center mb-4">Recovery &amp; Aftercare</h2>
          <Row className="g-4 text-center">
            {[
              "Same-day discharge",
              "Minimal downtime",
              "Simple wound care at home",
              "Suture removal in 5–7 days",
              "Scar care for optimal cosmetic outcome",
              "Quick return to daily activities",
            ].map((item) => (
              <Col sm={6} md={4} key={item}>
                <Card className="p-3 service-info-pill-card">{item}</Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="service-category-cta text-center">
        <Container>
          <h2>Scar-Minimized Skin Procedures</h2>
          <p>
            Consult our dermatologist for surgical removal of skin growths and
            cosmetic skin corrections.
          </p>
          <Link href="/appointment" className="ds-btn-white">
            Book Surgical Consultation
          </Link>
        </Container>
      </section>
    </main>
  );
}
