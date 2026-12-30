"use client";

import { Container, Row, Col } from "react-bootstrap";
import Link from "next/link";
import WhyChooseUs from "@/components/WhyChooseUs";
import TrustStats from "@/components/TrustStats";
import FeedbackForm from "../components/FeedbackForm";
import SkinSchool from "@/components/SkinSchool";
import TrendsSection from "@/components/TrendsSection";

export default function Home() {
  const services = [
    {
      title: "Cosmetic Dermatology",
      description:
        "Advanced aesthetic treatments including Botox, fillers, and anti-aging solutions.",
      image: "/images/services/cosmeticderma.webp",
      link: "/services/cosmetic-dermatology",
    },
    {
      title: "Laser Treatment",
      description:
        "Laser procedures for pigmentation, scars, and hair reduction.",
      image: "/images/services/laser.webp",
      link: "/services/laser-treatment",
    },
    {
      title: "Hair Loss Treatment",
      description:
        "PRP therapy and medical treatments for hair thinning and baldness.",
      image: "/images/services/hair-loss.webp",
      link: "/services/medical-dermatology",
    },
    {
      title: "Acne & Scar Treatment",
      description:
        "Customised acne treatment plans and scar reduction procedures.",
      image: "/images/services/acne-scar.webp",
      link: "/services/medical-dermatology",
    },
    {
      title: "Skin Rejuvenation",
      description:
        "Glow-enhancing therapies to restore youthful and healthy skin.",
      image: "/images/services/skin-rejuvenation.webp",
      link: "/services/cosmetic-dermatology",
    },
    {
      title: "Chemical Peels",
      description:
        "Medical-grade peels to improve texture, tone, and pigmentation.",
      image: "/images/services/chemical-peel.webp",
      link: "/services/cosmetic-dermatology",
    },
  ];

  return (
    <main>
      {/* HERO SECTION */}
      <section className="funnel-hero">
        <div className="hero-container">
          <div className="funnel-content-left">
            <span className="ds-eyebrow">Derma Suite Clinic • Nashik</span>
            <h1 className="hero-title">
              Dermatologist in Nashik
              <br />
              Skin, Hair &amp; Aesthetic Care
            </h1>

            <p className="hero-subtitle">
              <strong>Derma Suite</strong> is a dermatology and cosmetology
              clinic in Nashik offering treatment for skin, hair, and cosmetic
              concerns with modern technology, led by{" "}
              <strong>Dr. Aditi Patil</strong> (MBBS, DDVL).
            </p>

            <div className="hero-actions">
              <Link href="/appointment" className="ds-btn-primary">
                Book Appointment
              </Link>
              <Link href="/services" className="ds-btn-outline">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services-section">
        <Container>
          <div className="text-center">
            <span className="ds-eyebrow">What We Offer</span>
            <h2 className="services-heading">
              Our Dermatology Services in Nashik
            </h2>
            <p className="services-subheading">
              Evidence-based skin, hair, laser, and aesthetic treatments
              tailored to your individual needs.
            </p>
          </div>

          <Row className="g-4">
            {services.map((service, index) => (
              <Col lg={6} key={index}>
                <article className="service-horizontal-card h-100">
                  <Row className="g-0 align-items-stretch h-100">
                    <Col md={5}>
                      <div className="service-image">
                        <img src={service.image} alt={service.title} />
                      </div>
                    </Col>

                    <Col md={7} className="d-flex align-items-center">
                      <div className="service-content">
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-description">
                          {service.description}
                        </p>
                        <Link href={service.link} className="service-link">
                          Learn More →
                        </Link>
                      </div>
                    </Col>
                  </Row>
                </article>
              </Col>
            ))}
          </Row>

          <div className="text-center mt-5">
            <Link href="/services" className="ds-btn-outline">
              View All 40+ Treatments →
            </Link>
          </div>
        </Container>
      </section>

      <WhyChooseUs />

      {/* ABOUT PREVIEW */}
      <section className="about-section py-5">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="about-subtitle">ABOUT US</span>

              <h2 className="about-title">Meet Your Dermatologist in Nashik</h2>

              <p className="about-text">
                <strong>Dr. Aditi Patil</strong> is a dermatologist in Nashik
                with a special interest in cosmetic dermatology, including
                skin, hair and nail treatments. She focuses on providing
                personalised and evidence-based dermatological care using
                modern technology and established treatment methods.
              </p>

              <p className="about-text">
                Dr. Aditi Patil completed her{" "}
                <strong>
                  MBBS from Bharati Vidyapeeth Medical College &amp; Hospital,
                  Sangli
                </strong>{" "}
                and her{" "}
                <strong>
                  Diploma in Dermatology &amp; Venereology from Asia Institute
                  of Hair Transplant, Pune
                </strong>
                . She also holds a{" "}
                <strong>
                  Fellowship in Lasers, Aesthetic Dermatology &amp; Dermatosurgery
                </strong>{" "}
                from Shivani Skin Care &amp; Cosmetic Clinic, Surat.
              </p>

              <p className="about-text">
                She is a registered member of the{" "}
                <strong>
                  Indian Association of Dermatology, Venereology &amp; Leprosy
                  (IADVL)
                </strong>{" "}
                and a lifetime member of the{" "}
                <strong>Nashik Dermatology Association</strong>, and is
                registered with the <strong>Maharashtra Medical Council</strong>
                . She has also completed the{" "}
                <strong>HIV-ART Induction Course approved by NACO</strong>.
              </p>

              <Link href="/about" className="about-cta-btn">
                Learn More About Dr. Patil
              </Link>
            </Col>

            <Col lg={6}>
              <div className="about-img-bg">
                <div className="about-img-wrapper">
                  <img
                    src="/images/gallery/dr-aditi-about.jpg"
                    alt="Dr. Aditi Patil at Derma Suite Clinic in Nashik"
                    width="1024"
                    height="976"
                  />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CLINIC PERSPECTIVE & USPs */}
      <section className="info-section">
        <div className="info-container">
          <div className="info-header">
<<<<<<< HEAD
            <h2>Advanced Skin, Hair &amp; Laser Care in Nashik</h2>
            <p className="subtitle">Believe in yourself & Stay Beautiful!</p>
=======
            <h2>Dermatology Clinic in Nashik</h2>
            <p className="subtitle">Believe in yourself &amp; Stay Beautiful!</p>
>>>>>>> 9cf765984cded912ab101c6aad62a17264ebd72f
          </div>

          <div className="info-grid">
            <div className="info-philosophy">
              <h3>Our Perspective</h3>
              <p>
                In the era of social media, everyone wants to show their best
                side. At the <b>Derma Suite</b> skin clinic in Nashik, we
                believe that every person is beautiful in their own way.
              </p>
              <p>
                Serving in the field of cosmetology and dermatology for more
                than 4 years, we have always focused on an individual’s
                enhancement and overall health instead of exploiting
                insecurities about looks. With this philosophy, The Derma Suite
                Advanced Dermatology &amp; Cosmetology clinic offers a wide
                range of treatments bringing the latest cutting-edge equipment
                and metro-city expertise to North Maharashtra, especially
                Nashik.
              </p>
            </div>

            <div className="info-features">
              <div className="feature-card">
                <h4>Modern Solutions</h4>
                <p>
                  Modern problems require novel solutions. We provide advanced
                  treatments for skin, hair, and nail problems. Our exclusive
                  USPs include{" "}
                  <b>LASER treatments, Cosmetic Gynaecology, Dermatosurgery,</b>{" "}
                  and a dedicated <b>OT for Hair Transplants</b>.
                </p>
              </div>

              <div className="feature-card highlight-card">
                <h4>Exclusive Women’s Centre</h4>
                <p>
                  Derma Suite is a dedicated women’s center comprising an
                  Advanced Dermatology &amp; Cosmetology clinic, alongside an
                  IVF, Endoscopy &amp; Laparoscopy centre. Founded and run by
                  female staff, we strive to provide a pleasant, comfortable,
                  and secure experience for our female patients.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PHILOSOPHY SECTION */}
      <section className="philosophy-section">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="philosophy-left">
                <span className="philosophy-label">OUR PHILOSOPHY</span>
                <h2 className="philosophy-title">
                  Enhancing Natural Beauty <br /> With Medical Precision
                </h2>
                <p className="philosophy-text">
                  At Derma Suite, we believe dermatology is not just about
                  treatments — it is about confidence, safety, and long-term
                  skin health. Every procedure is designed to enhance your
                  natural features while preserving authenticity.
                </p>
              </div>
            </Col>

            <Col lg={6}>
              <div className="philosophy-cards">
                <div className="philosophy-card">
                  <h3>01. Science-Based Care</h3>
                  <p>
                    Evidence-informed dermatology using modern treatment
                    technology.
                  </p>
                </div>

                <div className="philosophy-card">
                  <h3>02. Personalised Approach</h3>
                  <p>
                    Customised treatments tailored to your unique skin &amp;
                    hair needs.
                  </p>
                </div>

                <div className="philosophy-card">
                  <h3>03. Natural-Looking Outcomes</h3>
                  <p>Focused on enhancing your appearance without overdoing it.</p>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CONSULTATION CTA */}
      <section className="home-cta-section d-flex align-items-center">
        <Container>
          <Row className="align-items-center">
            <Col lg={7} className="text-start text-md-start">
              <span className="cta-subtitle">DERMATOLOGIST NASHIK</span>

              <h2 className="cta-title">
                Request a <br /> Skin Consultation.
              </h2>

              <p className="cta-text">
                Book your consultation with <b>Dr. Aditi Patil</b>,
                dermatologist in Nashik. Our team will understand your skin,
                hair, or aesthetic concerns and discuss a suitable treatment
                plan. Care at Derma Suite is personalised and based on your
                clinical assessment.
              </p>
            </Col>

            <Col lg={5} className="text-lg-end mt-4 mt-lg-0">
              <Link href="/appointment" className="cta-btn">
                REQUEST CONSULTATION
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <TrustStats />
      <TrendsSection />
      <SkinSchool />
      <FeedbackForm />
    </main>
  );
}
