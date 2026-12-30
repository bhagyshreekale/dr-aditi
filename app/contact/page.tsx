"use client";

import { useState } from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { Container, Row, Col, Card, Form } from "react-bootstrap";
import Link from "next/link";
import FAQSection from "@/components/FAQSection";
import { SITE } from "@/app/seo-config";
import styles from "@/app/Contact.module.css";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    const cleanPhone = form.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/918799505624?text=${encodeURIComponent(
    `Hello Derma Suite,\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "N/A"}\nMessage: ${form.message || "I would like to enquire about a consultation."}`
  )}`;

  return (
    <main className={styles.contactPage}>
      {/* HERO */}
      <section className={`${styles.contactHero} text-center`}>
        <Container>
          <span className="ds-eyebrow">Get In Touch</span>
          <h1 className={styles.heroTitle}>
            Contact Derma Suite Skin Clinic Nashik
          </h1>
          <p className={styles.heroText}>
            Book a consultation with Dr. Aditi Patil, dermatologist in Nashik,
            or visit our clinic at Old Gangapur Naka for dermatology and
            aesthetic treatments.
          </p>
        </Container>
      </section>

      {/* CONTACT CARDS */}
      <section className={styles.contactSection}>
        <Container>
          <Row className="g-4">
            <Col md={4}>
              <Card className={`${styles.contactCard} h-100 text-center`}>
                <Card.Body>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <FaMapMarkerAlt />
                  </div>
                  <h2>Visit Us</h2>
                  <p>{SITE.address}</p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className={`${styles.contactCard} h-100 text-center`}>
                <Card.Body>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <FaPhoneAlt />
                  </div>
                  <h2>Call Us</h2>
                  <p>
                    <a href={`tel:${SITE.phone}`} className={styles.contactLink}>
                      {SITE.phoneDisplay}
                    </a>
                  </p>
                  <small>Mon – Sat | 10 AM – 7 PM</small>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className={`${styles.contactCard} h-100 text-center`}>
                <Card.Body>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <FaEnvelope />
                  </div>
                  <h2>Email</h2>
                  <p>
                    <a href={`mailto:${SITE.email}`} className={styles.contactLink}>
                      {SITE.email}
                    </a>
                  </p>
                  <small>We aim to reply within 24 hours</small>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* FORM + MAP */}
      <section className={styles.formMapSection}>
        <Container>
          <Row className="g-4 align-items-stretch">
            <Col lg={6}>
              <Card className={`${styles.formCard} h-100`}>
                <Card.Body className="p-3 p-md-4">
                  <h2 className="mb-3">Send Us a Message</h2>

                  {error && (
                    <div className={styles.alertError} role="alert">
                      {error}
                    </div>
                  )}

                  {submitted ? (
                    <div className={styles.alertSuccess} role="status">
                      <p className="fw-semibold mb-2">
                        Thank you, {form.name}! Your inquiry is ready.
                      </p>
                      <p className="mb-3">
                        Send it directly via WhatsApp for the fastest response,
                        or call us at{" "}
                        <a href={`tel:${SITE.phone}`} className={styles.contactLink}>
                          {SITE.phoneDisplay}
                        </a>
                        .
                      </p>
                      <div className="d-flex flex-wrap gap-2">
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ds-btn-primary"
                        >
                          Send via WhatsApp
                        </a>
                        <button
                          type="button"
                          className="ds-btn-outline"
                          onClick={() => {
                            setSubmitted(false);
                            setForm({ name: "", phone: "", email: "", message: "" });
                          }}
                        >
                          New Message
                        </button>
                      </div>
                    </div>
                  ) : (
                    <Form onSubmit={handleSubmit} noValidate>
                      <Row className="g-3">
                        <Col md={12}>
                          <Form.Group controlId="contact-name">
                            <Form.Label className={styles.label}>
                              Full Name *
                            </Form.Label>
                            <Form.Control
                              type="text"
                              placeholder="Enter your full name"
                              required
                              value={form.name}
                              onChange={(e) =>
                                setForm((f) => ({ ...f, name: e.target.value }))
                              }
                              className={styles.input}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={6}>
                          <Form.Group controlId="contact-phone">
                            <Form.Label className={styles.label}>
                              Phone Number *
                            </Form.Label>
                            <Form.Control
                              type="tel"
                              placeholder="10-digit mobile number"
                              required
                              value={form.phone}
                              onChange={(e) =>
                                setForm((f) => ({ ...f, phone: e.target.value }))
                              }
                              className={styles.input}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={6}>
                          <Form.Group controlId="contact-email">
                            <Form.Label className={styles.label}>
                              Email Address
                            </Form.Label>
                            <Form.Control
                              type="email"
                              placeholder="you@example.com"
                              value={form.email}
                              onChange={(e) =>
                                setForm((f) => ({ ...f, email: e.target.value }))
                              }
                              className={styles.input}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={12}>
                          <Form.Group controlId="contact-message">
                            <Form.Label className={styles.label}>
                              Your Message
                            </Form.Label>
                            <Form.Control
                              as="textarea"
                              rows={4}
                              placeholder="How can Dr. Aditi Patil help you?"
                              value={form.message}
                              onChange={(e) =>
                                setForm((f) => ({ ...f, message: e.target.value }))
                              }
                              className={styles.input}
                            />
                          </Form.Group>
                        </Col>

                        <Col md={12}>
                          <button type="submit" className="ds-btn-primary w-100">
                            Send Message
                          </button>
                        </Col>
                      </Row>
                    </Form>
                  )}
                </Card.Body>
              </Card>
            </Col>

            <Col lg={6}>
              <div className={styles.mapWrapper}>
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d59992.26468539066!2d73.75955284999999!3d19.986824050000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3bddeb988dcdaa37%3A0x500baa900951544e!2sDharmaraj%20Plaza%2C%20Yashwant%20Colony%2C%20Nashik%2C%20Maharashtra%20422005!3m2!1d20.0074655!2d73.7701697!5e0!3m2!1sen!2sin!4v1772004337923!5m2!1sen!2sin"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  title="Derma Suite Clinic Location in Nashik"
                />
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* OTHER LOCATIONS */}
      <section className={styles.clinicSection}>
        <Container>
          <h2 className="text-center mb-5">Our Clinic Locations</h2>

          <Row className="g-4">
            <Col md={4}>
              <Card className={`${styles.clinicCard} h-100 text-center`}>
                <Card.Body>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <FaMapMarkerAlt />
                  </div>
                  <h3>NextGen Advanced Cosmetic and Dermatology Clinic</h3>
                  <p>
                    AB Towers, Dnyandeep Housing Society,
                    <br />
                    Old Gangapur Naka, Gangapur Road,
                    <br />
                    Nashik – 422005
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className={`${styles.clinicCard} h-100 text-center`}>
                <Card.Body>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <FaMapMarkerAlt />
                  </div>
                  <h3>The Smiling Skin</h3>
                  <small className="d-block mb-2" style={{ color: "var(--ds-muted)" }}>
                    (Available on prior appointment)
                  </small>
                  <p>
                    Shop No 12, 1–2 Rashmi Arcade,
                    <br />
                    Jogging Track Road, Near Indiranagar,
                    <br />
                    Sai Nath Nagar, Nashik
                  </p>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className={`${styles.clinicCard} h-100 text-center`}>
                <Card.Body>
                  <div className={styles.iconCircle} aria-hidden="true">
                    <FaMapMarkerAlt />
                  </div>
                  <h3>Vardhaman Polyclinic</h3>
                  <small className="d-block mb-2" style={{ color: "var(--ds-muted)" }}>
                    (Available on prior appointment)
                  </small>
                  <p>
                    AB Towers, Dnyandeep Housing Society,
                    <br />
                    Old Gangapur Naka, Gangapur Road,
                    <br />
                    Nashik – 422005
                  </p>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>

      {/* CTA */}
      <section className="service-category-cta">
        <Container>
          <Row className="align-items-center g-4">
            <Col lg={8} className="text-start">
              <span className="cta-subtitle">ONLINE CONSULTATION</span>
              <h2 className="mb-3">
                Book an Online Appointment or Video Consultation
              </h2>
              <p className="mx-0 mb-0">
                Connect with our team from the comfort of your home. Schedule a
                video consultation to discuss your skin, hair, or aesthetic
                concerns.
              </p>
            </Col>
            <Col lg={4} className="text-lg-end text-start">
              <Link href="/appointment" className="ds-btn-white">
                Request Consultation
              </Link>
            </Col>
          </Row>
        </Container>
      </section>

      <FAQSection />
    </main>
  );
}
