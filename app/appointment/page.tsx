"use client";

import { useState } from "react";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { SITE } from "@/app/seo-config";
import styles from "@/app/Appointment.module.css";

const initialState = {
  name: "",
  phone: "",
  email: "",
  age: "",
  gender: "",
  service: "Medical Dermatology",
  date: "",
  slot: "10 AM – 12 PM",
  message: "",
};

export default function Appointment() {
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name.trim()) {
      setError("Please enter the patient's full name.");
      return;
    }
    if (form.phone.replace(/\D/g, "").length < 10) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!form.date) {
      setError("Please select your preferred appointment date.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/918799505624?text=${encodeURIComponent(
    `Hello Derma Suite Clinic,\nI'd like to request an appointment:\nName: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email || "N/A"}\nAge/Gender: ${form.age || "-"} / ${form.gender || "-"}\nDepartment: ${form.service}\nPreferred Date: ${form.date}\nTime Slot: ${form.slot}\nConcern: ${form.message || "General consultation"}`
  )}`;

  return (
    <main className={styles.page}>
      <Container style={{ maxWidth: "860px" }}>
        <Card className={styles.card}>
          <Card.Body className="p-4 p-md-5">
            <div className="text-center mb-4">
              <span className="ds-eyebrow">Derma Suite • Nashik</span>
              <h1 className={styles.title}>
                Book an Appointment with Dr. Aditi Patil
              </h1>
              <p className={styles.subtitle}>
                Schedule your skin, hair, laser or cosmetic dermatology
                consultation at Old Gangapur Naka, Nashik.
              </p>
            </div>

            {submitted ? (
              <div className={styles.successBox} role="status" aria-live="polite">
                <div className={styles.successIcon} aria-hidden="true">✓</div>
                <h2 className="h4 fw-bold mb-2">Appointment Request Ready</h2>
                <p style={{ color: "var(--ds-muted)" }}>
                  Confirm your slot directly with our reception on WhatsApp or
                  by phone so we can reserve your time.
                </p>

                <div className={styles.summary}>
                  <p><strong>Patient:</strong> {form.name}</p>
                  <p><strong>Phone:</strong> {form.phone}</p>
                  <p><strong>Department:</strong> {form.service}</p>
                  <p><strong>Preferred Date:</strong> {form.date} ({form.slot})</p>
                </div>

                <div className="d-flex flex-wrap justify-content-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ds-btn-primary"
                  >
                    Confirm via WhatsApp
                  </a>
                  <a href={`tel:${SITE.phone}`} className="ds-btn-outline">
                    Call {SITE.phoneDisplay}
                  </a>
                  <button
                    type="button"
                    className="ds-btn-outline"
                    onClick={() => {
                      setSubmitted(false);
                      setForm(initialState);
                    }}
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <Form onSubmit={handleSubmit} noValidate>
                {error && (
                  <div className={styles.errorBox} role="alert">
                    {error}
                  </div>
                )}

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group controlId="appt-name">
                      <Form.Label className={styles.label}>
                        Patient Name *
                      </Form.Label>
                      <Form.Control
                        type="text"
                        placeholder="Full Name"
                        required
                        value={form.name}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, name: e.target.value }))
                        }
                        className={styles.control}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="appt-phone">
                      <Form.Label className={styles.label}>
                        Phone Number *
                      </Form.Label>
                      <Form.Control
                        type="tel"
                        placeholder="10-digit Mobile Number"
                        required
                        value={form.phone}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, phone: e.target.value }))
                        }
                        className={styles.control}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group controlId="appt-email">
                      <Form.Label className={styles.label}>Email</Form.Label>
                      <Form.Control
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, email: e.target.value }))
                        }
                        className={styles.control}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="appt-age">
                      <Form.Label className={styles.label}>Age</Form.Label>
                      <Form.Control
                        type="number"
                        min={1}
                        max={120}
                        placeholder="Age in years"
                        value={form.age}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, age: e.target.value }))
                        }
                        className={styles.control}
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group controlId="appt-gender">
                      <Form.Label className={styles.label}>Gender</Form.Label>
                      <Form.Select
                        value={form.gender}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, gender: e.target.value }))
                        }
                        className={styles.control}
                      >
                        <option value="">Select gender</option>
                        <option value="Female">Female</option>
                        <option value="Male">Male</option>
                        <option value="Other">Other</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="appt-service">
                      <Form.Label className={styles.label}>
                        Consultation Type
                      </Form.Label>
                      <Form.Select
                        value={form.service}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, service: e.target.value }))
                        }
                        className={styles.control}
                      >
                        <option value="Medical Dermatology">
                          Medical Dermatology
                        </option>
                        <option value="Cosmetic Dermatology">
                          Cosmetic Dermatology
                        </option>
                        <option value="Laser Treatment">Laser Treatment</option>
                        <option value="Hair & Scalp Care">
                          Hair &amp; Scalp Care
                        </option>
                        <option value="Dermatosurgery">Dermatosurgery</option>
                        <option value="Online / Video Consultation">
                          Online / Video Consultation
                        </option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Row className="g-3 mb-3">
                  <Col md={6}>
                    <Form.Group controlId="appt-date">
                      <Form.Label className={styles.label}>
                        Preferred Date *
                      </Form.Label>
                      <Form.Control
                        type="date"
                        min={today}
                        required
                        value={form.date}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, date: e.target.value }))
                        }
                        className={styles.control}
                      />
                    </Form.Group>
                  </Col>

                  <Col md={6}>
                    <Form.Group controlId="appt-slot">
                      <Form.Label className={styles.label}>Time Slot</Form.Label>
                      <Form.Select
                        value={form.slot}
                        onChange={(e) =>
                          setForm((f) => ({ ...f, slot: e.target.value }))
                        }
                        className={styles.control}
                      >
                        <option value="10 AM – 12 PM">10 AM – 12 PM</option>
                        <option value="12 PM – 2 PM">12 PM – 2 PM</option>
                        <option value="4 PM – 6 PM">4 PM – 6 PM</option>
                        <option value="6 PM – 7 PM">6 PM – 7 PM</option>
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-4" controlId="appt-message">
                  <Form.Label className={styles.label}>
                    Symptoms / Concern
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    placeholder="Briefly describe your skin, hair or aesthetic concern"
                    value={form.message}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, message: e.target.value }))
                    }
                    className={styles.control}
                  />
                </Form.Group>

                <button type="submit" className="ds-btn-primary w-100">
                  Request Appointment
                </button>

                <p className={styles.note}>
                  Prefer calling directly? Reach us Mon–Sat, 10 AM – 7 PM at{" "}
                  <a href={`tel:${SITE.phone}`}>{SITE.phoneDisplay}</a>.
                </p>
              </Form>
            )}
          </Card.Body>
        </Card>
      </Container>
    </main>
  );
}
