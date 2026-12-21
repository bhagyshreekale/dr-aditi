"use client";

import { Container, Row, Col } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";
import styles from "@/app/TrustStats.module.css";

function CountUp({ end, suffix = "", duration = 1400 }) {
  const [count, setCount] = useState(end);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      setCount(end);
      return;
    }

    let frame;
    const run = () => {
      if (started.current) return;
      started.current = true;
      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setCount(Math.round(eased * end));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frame) cancelAnimationFrame(frame);
    };
  }, [end, duration]);

  return (
    <span ref={ref}>
      {count.toLocaleString("en-US")}
      {suffix}
    </span>
  );
}

export default function TrustStats() {
  return (
    <section className={styles.trustSection} aria-labelledby="trust-stats-heading">
      <Container>
        <div className={styles.headingWrap}>
          <span className="ds-eyebrow">Our Clinic in Numbers</span>
          <h2 id="trust-stats-heading" className={styles.heading}>
            Trusted Dermatology Care in Nashik
          </h2>
        </div>

        <Row className="g-4 text-center">
          <Col md={4}>
            <div className={styles.statCard}>
              <p className={styles.value}>
                <CountUp end={44} suffix="%" />
              </p>
              <p className={styles.label}>Improved Skin Outcomes</p>
            </div>
          </Col>

          <Col md={4}>
            <div className={`${styles.statCard} ${styles.highlight}`}>
              <p className={styles.value}>
                <CountUp end={15269} suffix="+" />
              </p>
              <p className={styles.label}>Happy Patients</p>
            </div>
          </Col>

          <Col md={4}>
            <div className={styles.statCard}>
              <p className={styles.value}>
                <CountUp end={19} suffix="+" />
              </p>
              <p className={styles.label}>Advanced Treatments</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
