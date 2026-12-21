"use client";

import { Container, Row, Col, Card } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";

export default function MedicalDermatology() {
  const conditions = [
    {
      title: "Acne & Acne Scars",
      img: "/images/acne.jpg",
      desc: "Advanced treatment plans including medical therapy, peels and laser for active acne and scars.",
      points: [
        "Controls oil production",
        "Reduces inflammation",
        "Prevents future breakouts",
        "Minimizes acne marks",
      ],
    },
    {
      title: "Eczema & Dermatitis",
      img: "/images/eczema.jpg",
      desc: "Management of itchy, inflamed skin using medical creams, lifestyle guidance and trigger control.",
      points: [
        "Reduces redness & itching",
        "Restores skin barrier",
        "Prevents flare-ups",
        "Long-term skin care plan",
      ],
    },
    {
      title: "Psoriasis Treatment",
      img: "/images/psoriasis.jpg",
      desc: "Customized therapy including topical, oral and phototherapy options for chronic psoriasis.",
      points: [
        "Controls scaling & plaques",
        "Reduces inflammation",
        "Improves skin comfort",
        "Long-term disease control",
      ],
    },
    {
      title: "Fungal Infections",
      img: "/images/fungal.jpg",
      desc: "Treatment for ringworm, dandruff, nail fungus and other recurrent fungal infections.",
      points: [
        "Eliminates infection source",
        "Prevents recurrence",
        "Treats scalp & body",
        "Improves skin hygiene",
      ],
    },
    {
      title: "Hair Loss (Alopecia)",
      img: "/images/hair-loss.jpg",
      desc: "Diagnosis and treatment of hair fall using medical therapy, PRP and nutritional correction.",
      points: [
        "Reduces hair fall",
        "Stimulates hair growth",
        "Strengthens hair roots",
        "Improves hair density",
      ],
    },
    {
      title: "Vitiligo Management",
      img: "/images/vitiligo.jpg",
      desc: "Early diagnosis and treatment to stabilize vitiligo and promote repigmentation.",
      points: [
        "Stops progression",
        "Stimulates pigment cells",
        "Improves skin appearance",
        "Phototherapy options available",
      ],
    },
  ];

  return (
    <main>
      <section className="service-category-hero text-center">
        <Container>
          <span className="ds-eyebrow">Clinical Care</span>
          <h1 className="service-category-title">
            Medical Dermatology in Nashik
          </h1>
          <p className="service-category-subtitle">
            Diagnosis and treatment of skin, hair and nail disorders by Dr.
            Aditi Patil, using evidence-based medical dermatology at Derma
            Suite, Nashik.
          </p>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <Row className="g-4">
            {conditions.map((item) => (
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
          <h2 className="fw-bold text-center mb-4">Our Treatment Approach</h2>
          <Row className="g-4 text-center">
            {[
              "Detailed skin, hair & nail examination",
              "Accurate diagnosis with dermoscopy",
              "Personalized medical treatment plan",
              "Lifestyle & diet guidance",
              "Follow-up for long-term control",
              "Advanced therapies when needed",
            ].map((step) => (
              <Col sm={6} md={4} key={step}>
                <Card className="p-3 service-info-pill-card">{step}</Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      <section className="py-5">
        <Container>
          <h2 className="fw-bold text-center mb-4">
            When Should You See a Dermatologist?
          </h2>
          <Row className="g-4 text-center">
            {[
              "Persistent acne or pimples",
              "Severe itching or rashes",
              "Hair fall or bald patches",
              "Skin infections not healing",
              "White or dark skin patches",
              "Chronic dandruff or scalp issues",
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
          <h2>Healthy Skin Starts with Professional Care</h2>
          <p>
            Book a consultation for accurate diagnosis and appropriate medical
            dermatology treatment tailored to your condition.
          </p>
          <Link href="/appointment" className="ds-btn-white">
            Book Appointment
          </Link>
        </Container>
      </section>
    </main>
  );
}
