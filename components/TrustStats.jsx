"use client";

import { Container, Row, Col } from "react-bootstrap";
import { useEffect, useRef, useState } from "react";

function CountUp({ end, suffix = "", duration = 1600 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    let frame;

    const run = () => {
      if (started.current) return;
      started.current = true;

      const startTime = performance.now();
      const tick = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // easeOutCubic
        setCount(Math.round(eased * end));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          run();
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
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
    <section className="trust-section">
      <Container>
        <p className="trust-subtitle">OUR CLINIC IN NUMBERS</p>

        <Row className="g-4 text-center">
          <Col md={4}>
            <div className="stat-card">
              <h2 className="gradient-text">
                <CountUp end={44} suffix="%" />
              </h2>
              <p>Improved Skin Outcomes</p>
            </div>
          </Col>

          <Col md={4}>
            <div className="stat-card highlight">
              <h2 className="gradient-text">
                <CountUp end={15269} suffix="+" />
              </h2>
              <p>Happy Patients</p>
            </div>
          </Col>

          <Col md={4}>
            <div className="stat-card">
              <h2 className="gradient-text">
                <CountUp end={19} suffix="+" />
              </h2>
              <p>Advanced Treatments</p>
            </div>
          </Col>
        </Row>
      </Container>

      <style jsx>{`
        .trust-section {
          padding: 120px 0;
          background: linear-gradient(to bottom, #ffffff, #fafafa);
        }

        .trust-subtitle {
          text-align: center;
          font-size: 13px;
          letter-spacing: 3px;
          color: #e2725b;
          margin-bottom: 70px;
          font-weight: 700;
        }

        .stat-card {
          padding: 40px 25px;
          border-radius: 20px;
          background: rgba(255, 255, 255, 0.7);
          backdrop-filter: blur(10px);
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
          transition: all 0.4s ease;
          border: 1px solid rgba(0, 0, 0, 0.05);
        }

        .stat-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
        }

        .stat-card.highlight {
          background: linear-gradient(135deg, #fff0f0, #ffffff);
          border: 1px solid rgba(193, 18, 31, 0.2);
        }

        .stat-card h2 {
          font-size: 56px;
          font-weight: 800;
          margin-bottom: 10px;
        }

        .stat-card p {
          color: #666;
          font-size: 16px;
          margin: 0;
        }

        .gradient-text {
          background: linear-gradient(90deg, #e2725b, #e2725b);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        @media (max-width: 768px) {
          .stat-card h2 {
            font-size: 42px;
          }
        }
      `}</style>
    </section>
  );
}
