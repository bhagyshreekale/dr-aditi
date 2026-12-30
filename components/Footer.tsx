"use client";

import { useContext } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { ThemeContext } from "@/context/ThemeContext";
import Link from "next/link";
import { FaPhoneAlt, FaMapMarkerAlt, FaEnvelope } from "react-icons/fa";
import { SITE } from "@/app/seo-config";
import styles from "@/app/Footer.module.css";

export default function Footer() {
  const { dark } = useContext(ThemeContext);

  return (
    <footer className={`${styles.footer} ${dark ? styles.dark : styles.light}`}>
      <Container>
        <Row className={styles.footerRow}>
          <Col xl={4} lg={4} md={6}>
            <h2 className={styles.footerTitle}>DermaSuite</h2>
            <p className={styles.footerText}>
              Derma Suite is a dermatology and cosmetology clinic in Nashik for
              skin, hair &amp; aesthetic treatments, led by Dr. Aditi Patil
              (MBBS, DDVL) using modern technology and personalised care.
            </p>

            <div className={styles.footerContact}>
              <a href={`tel:${SITE.phone}`}>
                <FaPhoneAlt aria-hidden="true" />
                <span>{SITE.phoneDisplay}</span>
              </a>

              <a href={`mailto:${SITE.email}`}>
                <FaEnvelope aria-hidden="true" />
                <span>{SITE.email}</span>
              </a>

              <a
                href={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaMapMarkerAlt aria-hidden="true" />
                <span>{SITE.address}</span>
              </a>
            </div>
          </Col>

          <Col xl={3} lg={4} md={6}>
            <h2 className={styles.footerTitle}>Quick Links</h2>
            <ul className={styles.footerLinks}>
              <li>
<<<<<<< HEAD
                <Link href="/about" style={{ textDecoration: "none" }}>About us</Link>
=======
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
>>>>>>> 9cf765984cded912ab101c6aad62a17264ebd72f
              </li>
              <li>
                <Link href="/services" style={{ textDecoration: "none" }}>Services</Link>
              </li>
              <li>
                <Link href="/gallery" style={{ textDecoration: "none" }}>Gallery</Link>
              </li>
              <li>
<<<<<<< HEAD
                <Link href="/contact" style={{ textDecoration: "none" }}>Contact us</Link>
=======
                <Link href="/appointment">Book Appointment</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
>>>>>>> 9cf765984cded912ab101c6aad62a17264ebd72f
              </li>
            </ul>
          </Col>

          <Col xl={5} lg={4} md={12}>
            <div className={styles.mapCard}>
              <iframe
                title="Derma Suite Clinic location map in Nashik"
                src="https://www.google.com/maps/embed?pb=!1m23!1m12!1m3!1d59992.26468539066!2d73.75955284999999!3d19.986824050000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m8!3e6!4m0!4m5!1s0x3bddeb988dcdaa37%3A0x500baa900951544e!2sDharmaraj%20Plaza%2C%20Yashwant%20Colony%2C%20Nashik%2C%20Maharashtra%20422005!3m2!1d20.0074655!2d73.7701697!5e0!3m2!1sen!2sin!4v1772004337923!5m2!1sen!2sin"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Col>
        </Row>

        <div className={styles.footerBottom}>
          <div>© {new Date().getFullYear()} DermaSuite • All Rights Reserved</div>
          <div className={styles.credit}>
            Developed by{" "}
            <a
              href="https://blendigitals.com/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Blen Digital
            </a>
          </div>
        </div>
      </Container>
<<<<<<< HEAD

      <style jsx>{`
        .footer {
          padding: 90px 0 30px;
        }

        .footer a,
        .footer a:hover {
          text-decoration: none;
        }

        .light {
          background: #f9f6f5;
          color: #333;
        }

        .dark {
          background: #0f0f0f;
          color: #eee;
        }

        .footer-row {
          row-gap: 50px;
        }

        .footer-title {
          font-weight: 600;
          margin-bottom: 25px;
          position: relative;
          font-family: var(--font-playfair);
        }

        .footer-title::after {
          content: "";
          width: 45px;
          height: 3px;
          background: #f28b8b;
          position: absolute;
          bottom: -10px;
          left: 0;
          font-family: var(--font-playfair);
        }

        .footer-text {
          line-height: 1.8;
          font-size: 0.95rem;
          margin-bottom: 25px;
          font-family: var(--font-playfair);
        }

        .footer-contact a {
          display: flex;
          gap: 12px;
          margin-bottom: 14px;
          text-decoration: none;
          color: inherit;
          transition: 0.3s;
          font-size: 0.95rem;
          font-family: var(--font-playfair);
        }

        .footer-contact a:hover {
          color: #f28b8b;
          transform: translateX(6px);
        }

        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .footer-links li {
          margin-bottom: 14px;
          font-family: var(--font-playfair);
        }

        .footer-links a {
          text-decoration: none;
          color: inherit;
          position: relative;
          transition: 0.3s;
          font-family: var(--font-playfair);
        }

        .footer-links a:hover {
          color: #f28b8b;
        }

        .map-card {
          border-radius: 18px;
          overflow: hidden;
          background: ${dark ? "#1a1a1a" : "#fff"};
          box-shadow: 0 15px 40px rgba(0, 0, 0, 0.08);
          height: 100%;
        }

        .map-card iframe {
          width: 100%;
          height: 100%;
          min-height: 260px;
          border: 0;
        }

        .footer-bottom {
          text-align: center;
          margin-top: 60px;
          padding-top: 25px;
          font-size: 0.85rem;
          font-family: var(--font-playfair);
          border-top: 1px solid
            ${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};
        }

        /* 📱 MOBILE */
        @media (max-width: 767px) {
          .footer {
            padding: 70px 0 25px;
            text-align: center;
          }

          .footer-title::after {
            left: 50%;
            transform: translateX(-50%);
          }

          .footer-contact a {
            justify-content: center;
          }

          .map-card iframe {
            min-height: 220px;
          }
        }
      `}</style>
=======
>>>>>>> 9cf765984cded912ab101c6aad62a17264ebd72f
    </footer>
  );
}
