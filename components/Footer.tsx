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
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/gallery">Gallery</Link>
              </li>
              <li>
                <Link href="/appointment">Book Appointment</Link>
              </li>
              <li>
                <Link href="/contact">Contact Us</Link>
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
    </footer>
  );
}
