"use client";

import Link from "next/link";
import Image from "next/image";
import { useContext, useEffect, useRef, useState } from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { ThemeContext } from "@/context/ThemeContext";
import { usePathname } from "next/navigation";
import styles from "@/app/Navbar.module.css";

const GALLERY_TABS = [
  {
    key: "clinic",
    label: "Our Clinic",
    desc: "Spaces & interiors",
    href: "/gallery?tab=clinic",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    key: "procedure",
    label: "Dr. Procedure",
    desc: "Treatments in action",
    href: "/gallery?tab=procedure",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
  {
    key: "event",
    label: "Events & Awards",
    desc: "Moments & milestones",
    href: "/gallery?tab=event",
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
];

export default function CustomNavbar() {
  const { dark } = useContext(ThemeContext);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [mobileGalleryOpen, setMobileGalleryOpen] = useState(false);
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const lastScrollY = useRef(0);
  const pathname = usePathname();

  const isGalleryActive = pathname.startsWith("/gallery");
  const isServicesActive = pathname.startsWith("/services");

  useEffect(() => {
    lastScrollY.current = window.scrollY;
    let ticking = false;

    const updateNavbar = () => {
      const currentY = Math.max(window.scrollY, 0);
      const delta = currentY - lastScrollY.current;

      setScrolled(currentY > 24);

      if (currentY <= 80 || expanded || galleryOpen) {
        setHidden(false);
      } else if (delta > 6) {
        setHidden(true);
      } else if (delta < -6) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateNavbar);
      }
    };

    updateNavbar();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [expanded, galleryOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (galleryRef.current && !galleryRef.current.contains(e.target as Node)) {
        setGalleryOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setGalleryOpen(false);
        setExpanded(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  useEffect(() => {
    setGalleryOpen(false);
    setExpanded(false);
    setMobileGalleryOpen(false);
    setHidden(false);
  }, [pathname]);

  const handleClose = () => {
    setExpanded(false);
    setGalleryOpen(false);
    setMobileGalleryOpen(false);
  };

  return (
    <Navbar
      expand="lg"
      fixed="top"
      expanded={expanded}
      onToggle={(val) => setExpanded(val)}
      onFocus={() => setHidden(false)}
      className={`${styles.navbar} ${dark ? styles.dark : ""} ${scrolled ? styles.scrolled : ""} ${hidden ? styles.hidden : ""}`}
      aria-label="Main navigation"
    >
      <Container>
        <Link href="/" className={`navbar-brand ${styles.brand}`} onClick={handleClose}>
          <Image
            src="/logo.png"
            alt="DermaSuite logo"
            width={38}
            height={38}
            className={styles.logoImg}
            priority
          />
          <span className={styles.brandText}>DERMASUITE</span>
        </Link>

        <Navbar.Toggle
          aria-controls="ds-navbar-nav"
          aria-label="Toggle navigation menu"
          className={styles.toggler}
        >
          <span className={styles.bar} />
          <span className={styles.bar} />
          <span className={styles.bar} />
        </Navbar.Toggle>

        <Navbar.Collapse id="ds-navbar-nav" className={styles.collapse}>
          <Nav className="ms-auto align-items-lg-center gap-lg-1">
            <Link
              href="/"
              className={`${styles.navLink} ${pathname === "/" ? styles.active : ""}`}
              aria-current={pathname === "/" ? "page" : undefined}
              onClick={handleClose}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`${styles.navLink} ${pathname.startsWith("/about") ? styles.active : ""}`}
              aria-current={pathname.startsWith("/about") ? "page" : undefined}
              onClick={handleClose}
            >
              About
            </Link>
            <Link
              href="/services"
              className={`${styles.navLink} ${isServicesActive ? styles.active : ""}`}
              aria-current={pathname === "/services" || pathname === "/services/" ? "page" : undefined}
              onClick={handleClose}
            >
              Services
            </Link>

            {/* Gallery — Desktop Dropdown */}
            <div className={`${styles.galleryWrap} d-none d-lg-block`} ref={galleryRef}>
              <button
                type="button"
                className={`${styles.navLink} ${isGalleryActive ? styles.active : ""} ${galleryOpen ? styles.open : ""}`}
                onClick={() => setGalleryOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={galleryOpen}
              >
                Gallery
                <svg
                  className={`${styles.chevron} ${galleryOpen ? styles.rotated : ""}`}
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {galleryOpen && (
                <div className={styles.galleryMenu} role="menu">
                  <div className={styles.galleryHeader}>Gallery</div>
                  {GALLERY_TABS.map((tab) => (
                    <Link
                      key={tab.key}
                      href={tab.href}
                      role="menuitem"
                      className={styles.galleryItem}
                      onClick={handleClose}
                    >
                      <span className={styles.galleryIcon}>{tab.icon}</span>
                      <span className={styles.galleryInfo}>
                        <span className={styles.galleryLabel}>{tab.label}</span>
                        <span className={styles.galleryDesc}>{tab.desc}</span>
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Gallery — Mobile Accordion */}
            <div className={`${styles.mobileGallery} d-block d-lg-none`}>
              <button
                type="button"
                className={`${styles.navLink} ${styles.mobileGalleryBtn} ${isGalleryActive ? styles.active : ""}`}
                onClick={() => setMobileGalleryOpen((v) => !v)}
                aria-expanded={mobileGalleryOpen}
              >
                Gallery
                <svg
                  className={`${styles.chevron} ${mobileGalleryOpen ? styles.rotated : ""}`}
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              <div className={`${styles.mobileSub} ${mobileGalleryOpen ? styles.expanded : ""}`}>
                {GALLERY_TABS.map((tab) => (
                  <Link
                    key={tab.key}
                    href={tab.href}
                    className={styles.mobileSubItem}
                    onClick={handleClose}
                  >
                    <span className={`${styles.galleryIcon} ${styles.galleryIconSm}`}>
                      {tab.icon}
                    </span>
                    {tab.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/contact"
              className={`${styles.navLink} ${pathname.startsWith("/contact") ? styles.active : ""}`}
              aria-current={pathname.startsWith("/contact") ? "page" : undefined}
              onClick={handleClose}
            >
              Contact
            </Link>

            <Link href="/appointment" className={styles.cta} onClick={handleClose}>
              Book Appointment
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
