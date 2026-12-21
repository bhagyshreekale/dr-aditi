import { Container, Row, Col } from "react-bootstrap";
import Link from "next/link";
import { CheckCircleFill } from "react-bootstrap-icons";
import FuturePlans from "@/components/FuturePlans";
import { SITE, buildOpenGraph } from "../seo-config";

export const metadata = {
  title: "About Dr. Aditi Patil — Dermatologist in Nashik",
  description:
    "Meet Dr. Aditi Patil (MBBS, DDVL), a dermatologist in Nashik at Derma Suite Clinic offering medical dermatology, cosmetic dermatology, laser and hair treatments.",
  keywords: [
    "about Dr Aditi Patil",
    "dermatologist in Nashik",
    "skin specialist Nashik",
    "cosmetic dermatologist Nashik",
    "Dr. Aditi Patil qualifications",
    "Derma Suite doctor",
  ],
  alternates: { canonical: "/about" },
  openGraph: buildOpenGraph({
    title: "About Dr. Aditi Patil — Dermatologist in Nashik",
    description:
      "Meet Dr. Aditi Patil (MBBS, DDVL), a dermatologist in Nashik at Derma Suite Clinic offering medical, cosmetic, laser and hair treatments.",
    path: "/about",
  }),
};

export default function About() {
  return (
    <main className="about-page">
      {/* ABOUT PREVIEW */}
      <section className="about-section py-5">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <span className="about-subtitle">ABOUT US</span>

              <h1 className="about-title">
                About Dr. Aditi Patil, Dermatologist in Nashik
              </h1>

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
                <strong>Nashik Dermatology Association</strong>. She has also
                completed the{" "}
                <strong>HIV-ART Induction Course approved by NACO</strong>.
              </p>

              <p className="about-text">
                <strong>Registration:</strong> {SITE.registrationStatus} with
                the {SITE.registrationAuthority}
                {SITE.registrationNumber
                  ? ` (Reg. No. ${SITE.registrationNumber})`
                  : ""}
                .
              </p>
            </Col>

            <Col lg={6}>
              <div className="about-img-bg">
                <div className="about-img-wrapper">
                  <img
                    src="/images/gallery/dr-aditi-about.jpg"
                    alt="Dr. Aditi Patil, dermatologist in Nashik"
                    width="1024"
                    height="976"
                    loading="eager"
                  />
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* OUR JOURNEY SECTION */}
      <section className="journey-section">
        <Container>
          <Row className="text-center mb-4">
            <Col>
              <span className="journey-subtitle">OUR JOURNEY</span>
              <h2 className="journey-title">
                Commitment to Excellence in Dermatology
              </h2>
              <p className="journey-desc">
                Our clinic blends science, aesthetics, and personalised care to
                deliver natural and long-lasting skin &amp; hair results.
              </p>
            </Col>
          </Row>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-content">
                <h3>Medical Foundation</h3>
                <p>
                  Strong academic background with MBBS &amp; DDVL and advanced
                  training in laser and dermatosurgery.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-content">
                <h3>Modern Technology</h3>
                <p>
                  Use of modern dermatology equipment and evidence-based
                  treatment protocols.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-content">
                <h3>Personalised Care</h3>
                <p>
                  Every treatment plan is customised according to individual
                  skin type and concern.
                </p>
              </div>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot" aria-hidden="true" />
              <div className="timeline-content">
                <h3>Natural-Looking Outcomes</h3>
                <p>
                  Focused on enhancing your natural appearance while
                  maintaining skin health and safety.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-5 my-3">
        <Container>
          <Row className="align-items-center g-5">
            <Col lg={6}>
              <div className="about-image-wrapper">
                <img
                  src="/images/services/about.webp"
                  alt="Dermatology skin treatment at Derma Suite Clinic"
                  className="about-main-img"
                  width="600"
                  height="700"
                  loading="eager"
                />

                <div className="about-feature-box">
                  <div className="feature-item">
                    <CheckCircleFill className="feature-icon" aria-hidden="true" />
                    <div>
                      <h3>Acne &amp; Scar Treatment</h3>
                      <p>Advanced dermatological care with lasers &amp; peels.</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <CheckCircleFill className="feature-icon" aria-hidden="true" />
                    <div>
                      <h3>Hair Loss Solutions</h3>
                      <p>PRP therapy and medical scalp treatments.</p>
                    </div>
                  </div>

                  <div className="feature-item">
                    <CheckCircleFill className="feature-icon" aria-hidden="true" />
                    <div>
                      <h3>Anti-Aging Procedures</h3>
                      <p>Botox, fillers &amp; skin rejuvenation.</p>
                    </div>
                  </div>
                </div>
              </div>
            </Col>

            <Col lg={6}>
              <span className="about-label">WHAT WE DO</span>

              <h2 className="about-heading">
                Dermatologist for Skin, Hair &amp; Aesthetic Care in Nashik
              </h2>

              <p className="about-desc">
                Dr. Aditi Patil is a dermatologist in Nashik with MBBS &amp;
                DDVL and a fellowship in Laser, Aesthetics &amp; Dermatosurgery.
                She provides evidence-based skin, hair, and anti-aging
                treatments using modern technology at Derma Suite.
              </p>

              <Link href="/appointment" className="about-cta-btn">
                BOOK APPOINTMENT
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <FuturePlans />
    </main>
  );
}
