"use client";

import { Container } from "react-bootstrap";
import { useState } from "react";
import styles from "@/app/WhyChooseUs.module.css";

const features = [
  {
    title: "State-of-the-Art Equipment",
    desc: "Advanced dermatology clinic with modern equipment and a dedicated operation theatre for procedures like hair transplant and dermatosurgery.",
  },
  {
    title: "For Women, By Women",
    desc: "A comfortable and safe environment designed especially for women, with personalized dermatology and aesthetic care.",
  },
  {
    title: "Certified Specialist",
    desc: "Treatment provided by a certified dermatologist with Fellowship in Lasers, Aesthetic Dermatology, and Dermatosurgery.",
  },
  {
    title: "Modern Cosmetic Dermatology",
    desc: "Equipped with the latest technology and modern devices for advanced cosmetic dermatology treatments.",
  },
];

export default function WhyChooseUs() {
  const [active, setActive] = useState(0);

  const next = () =>
    setActive((prev) => (prev === features.length - 1 ? 0 : prev + 1));

  const prev = () =>
    setActive((prev) => (prev === 0 ? features.length - 1 : prev - 1));

  return (
    <section className={styles.collapseSection} aria-labelledby="why-choose-heading">
      <Container>
        <span className="ds-eyebrow">Why Choose Us</span>
        <div className={styles.header}>
          <h2 id="why-choose-heading">
            We’re good. <span>Here’s why.</span>
          </h2>

          <div className={styles.nav} role="group" aria-label="Slide controls">
            <button
              type="button"
              className={styles.navBtn}
              onClick={prev}
              aria-label="Previous highlight"
            >
              ‹
            </button>
            <button
              type="button"
              className={styles.navBtn}
              onClick={next}
              aria-label="Next highlight"
            >
              ›
            </button>
          </div>
        </div>

        <div className={styles.slider}>
          {[0, 1].map((offset) => {
            const index = (active + offset) % features.length;
            const isActive = offset === 0;

            return (
              <article
                key={features[index].title}
                className={`${styles.slide} ${isActive ? styles.active : ""}`}
              >
                <h3>{features[index].title}</h3>
                <p>{features[index].desc}</p>
              </article>
            );
          })}
        </div>

        <div className={styles.dots} role="tablist" aria-label="Choose highlight">
          {features.map((f, i) => (
            <button
              key={f.title}
              type="button"
              role="tab"
              aria-selected={active === i}
              aria-label={`Show ${f.title}`}
              className={`${styles.dot} ${active === i ? styles.dotActive : ""}`}
              onClick={() => setActive(i)}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
