"use client";
import { Container, Row, Col } from "react-bootstrap";
import Link from "next/link";
import styles from "../app/FuturePlans.module.css";

const plans = [
  {
    tag: "Coming Soon",
    tagClass: "tagBlue",
    emoji: "👨",
    title: "Men's Aesthetics",
    subtitle: "Skin has no gender. Neither does great care.",
    description:
      "Men's skin is structurally different — thicker, oilier, and subject to daily shaving trauma. Dr. Patil's Men's Aesthetics programme is designed for male skin concerns with simple routines and practical skin care.",
    services: [
      "Acne & Oiliness Control",
      "Beard & Scalp Care (PRP)",
      "Under-eye Correction",
      "Anti-ageing Injectables",
      "Laser Hair Removal",
      "Men's Skin Care Kits",
    ],
    cta: "Join the Waitlist",
    waText: "Hi Dr. Aditi Patil's team, I'd like to join the waitlist for Men's Aesthetics.",
    cardClass: "cardBlue",
    ctaClass: "ctaBlue",
    dotClass: "dotBlue",
  },
  {
    tag: "Launching Soon",
    tagClass: "tagAmber",
    emoji: "💊",
    title: "Post-Procedure Kits",
    subtitle: "Your skin just had a procedure. Now protect it.",
    description:
      "Recovery is where results are made or lost. Dr. Patil has curated post-procedure skin care kits formulated to calm, protect, and accelerate healing after peels, laser, microneedling, and injectables.",
    services: [
      "Post-Laser Repair Kit",
      "Post-Peel Healing Kit",
      "Post-Microneedling Kit",
      "Post-Injectable Care Kit",
    ],
    cta: "Notify Me",
    waText: "Hi Dr. Aditi Patil's team, please notify me when Post-Procedure Kits launch.",
    cardClass: "cardAmber",
    ctaClass: "ctaAmber",
    dotClass: "dotAmber",
  },
  {
    tag: "In Development",
    tagClass: "tagGreen",
    emoji: "🌿",
    title: "Skin Wellness",
    subtitle: "Beyond the surface.",
    description:
      "Your skin is a mirror of your internal health. Dr. Patil's Skin Wellness programme combines clinical dermatology with nutrition, lifestyle, and gut health to address root causes rather than just symptoms.",
    services: [
      "Nutrition & Skin (Gut-Skin Axis)",
      "Sleep & Stress Management",
      "Movement & Lymphatic Health",
      "Evidence-based Supplement Protocols",
      "Mind-Skin Connection",
    ],
    cta: "Express Interest",
    waText: "Hi Dr. Aditi Patil's team, I'd like to express interest in the Skin Wellness programme.",
    cardClass: "cardGreen",
    ctaClass: "ctaGreen",
    dotClass: "dotGreen",
  },
];

export default function FuturePlans() {
  return (
    <section className={styles.section} aria-labelledby="future-plans-heading">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={8} className="text-center">
            <span className={styles.badge}>What&apos;s Next</span>
            <h2 id="future-plans-heading" className={styles.heading}>
              The Future of <em>Skin Care</em> at Our Clinic
            </h2>
            <p className={styles.subtext}>
              We&apos;re constantly expanding our services. Here&apos;s
              what&apos;s coming — be the first to know.
            </p>
          </Col>
        </Row>

        <Row className="g-4 mt-3">
          {plans.map((plan) => (
            <Col key={plan.title} xs={12} md={4}>
              <article className={`${styles.card} ${styles[plan.cardClass]}`}>
                <div className={styles.cardTop}>
                  <span className={`${styles.cardTag} ${styles[plan.tagClass]}`}>
                    {plan.tag}
                  </span>
                  <span className={styles.emoji} aria-hidden="true">
                    {plan.emoji}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{plan.title}</h3>
                <p className={styles.cardSubtitle}>{plan.subtitle}</p>
                <p className={styles.cardDesc}>{plan.description}</p>
                <ul className={styles.serviceList}>
                  {plan.services.map((s) => (
                    <li key={s}>
                      <span
                        className={`${styles.dot} ${styles[plan.dotClass]}`}
                        aria-hidden="true"
                      />
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href={`https://wa.me/918799505624?text=${encodeURIComponent(plan.waText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${styles.ctaBtn} ${styles[plan.ctaClass]}`}
                >
                  {plan.cta} →
                </a>
              </article>
            </Col>
          ))}
        </Row>

        <Row className="mt-5">
          <Col xs={12}>
            <div className={styles.bottomBanner}>
              <p className={styles.bannerSub}>Have a suggestion or special request?</p>
              <p className={styles.bannerTitle}>
                Tell us what you&apos;d like to see at Dr. Aditi Patil&apos;s clinic.
              </p>
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <a
                  href="https://wa.me/918799505624?text=Hi%20Dr.%20Aditi%20Patil%27s%20team%2C%20I%20have%20a%20suggestion%20for%20Derma%20Suite."
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.waBtn}
                >
                  Share Your Feedback on WhatsApp
                </a>
                <Link href="/contact" className={styles.secondaryBtn}>
                  Contact Clinic
                </Link>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
