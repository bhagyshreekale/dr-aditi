"use client";

import { useState, useEffect, Suspense } from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useSearchParams } from "next/navigation";
import styles from "@/app/Gallery.module.css";

const TABS = [
  {
    key: "clinic",
    label: "Our Clinic",
    sublabel: "Spaces & interiors",
  },
  {
    key: "procedure",
    label: "Dr. Procedure",
    sublabel: "Treatments in action",
  },
  {
    key: "event",
    label: "Events & Awards",
    sublabel: "Moments & milestones",
  },
];

const gallery = {
  clinic: [
    "/images/gallery/P4600120.webp",
    "/images/gallery/P4600146.webp",
    "/images/gallery/P4600178.webp",
    "/images/gallery/P4600184.webp",
    "/images/gallery/IMG_8424.webp",
    "/images/gallery/IMG_8474.webp",
    "/images/gallery/IMG_8478.webp",
    "/images/gallery/IMG_8480.webp",
    "/images/gallery/IMG_8503.webp",
    "/images/gallery/IMG_8507.webp",
    "/images/gallery/IMG_8508.webp",
    "/images/gallery/IMG_8514.webp",
    "/images/gallery/IMG_8537.webp",
    "/images/gallery/IMG_8550.webp",
    "/images/gallery/IMG_8554.webp",
    "/images/gallery/IMG_8576.webp",
  ],
  procedure: [
    "/images/gallery/gallery2.webp",
    "/images/gallery/gallery3.webp",
    "/images/gallery/gallery4.webp",
    "/images/gallery/gallery5.webp",
    "/images/gallery/dr.webp",
    "/images/gallery/gallery7.webp",
    "/images/gallery/new.webp",
  ],
  event: [
    "/images/gallery/event.webp",
    "/images/gallery/award.webp",
  ],
};

function GalleryInner() {
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get("tab");
  const initialTab = TABS.some((tab) => tab.key === requestedTab)
    ? requestedTab
    : "clinic";

  const [activeTab, setActiveTab] = useState(initialTab);
  const [lightbox, setLightbox] = useState(null);

  const activeImages = gallery[activeTab] || [];
  const activeTabData = TABS.find((t) => t.key === activeTab) || TABS[0];

  useEffect(() => {
    const tab = searchParams.get("tab");
    if (tab && TABS.some((item) => item.key === tab)) {
      setActiveTab(tab);
      setLightbox(null);
    }
  }, [searchParams]);

  useEffect(() => {
    if (lightbox === null) return;
    const handleKey = (e) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight") {
        setLightbox((prev) => (prev + 1) % activeImages.length);
      }
      if (e.key === "ArrowLeft") {
        setLightbox((prev) => (prev - 1 + activeImages.length) % activeImages.length);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightbox, activeImages.length]);

  return (
    <main className={styles.galleryPage}>
      <section className={styles.galleryHero}>
        <Container>
          <div className={styles.heroInner}>
            <span className={styles.heroEyebrow}>Visual Journey</span>
            <h1 className={styles.heroTitle}>Derma Suite Gallery</h1>
            <p className={styles.heroSub}>
              View our clinic facilities, treatment rooms, procedures, and
              milestones at Derma Suite, Nashik.
            </p>
          </div>
        </Container>
      </section>

      <section className={styles.galleryControls} aria-label="Gallery category filters">
        <Container>
          <div className={styles.controlsRow}>
            <div className={styles.tabsList} role="tablist" aria-label="Gallery categories">
              {TABS.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`${styles.tabBtn} ${isActive ? styles.tabActive : ""}`}
                    onClick={() => {
                      setActiveTab(tab.key);
                      setLightbox(null);
                    }}
                  >
                    <span>{tab.label}</span>
                    <span className={styles.tabCount}>{gallery[tab.key].length}</span>
                  </button>
                );
              })}
            </div>

            <div className={styles.countPill} aria-live="polite">
              <span>{activeImages.length}</span>
              <span>photos</span>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.galleryGrid}>
        <Container>
          {activeImages.length > 0 ? (
            <Row className="g-3 g-md-4">
              {activeImages.map((img, index) => (
                <Col xl={4} lg={4} md={6} xs={12} key={`${activeTab}-${img}`}>
                  <button
                    type="button"
                    className={styles.gCard}
                    onClick={() => setLightbox(index)}
                    aria-label={`View ${activeTabData.label} photo ${index + 1} of ${activeImages.length}`}
                  >
                    <img
                      src={img}
                      alt={`${activeTabData.label} — photo ${index + 1}`}
                      loading={index < 6 ? "eager" : "lazy"}
                      draggable={false}
                    />
                    <span className={styles.gOverlay} aria-hidden="true">
                      <span className={styles.gZoomIcon}>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="11" cy="11" r="8" />
                          <line x1="21" y1="21" x2="16.65" y2="16.65" />
                          <line x1="11" y1="8" x2="11" y2="14" />
                          <line x1="8" y1="11" x2="14" y2="11" />
                        </svg>
                      </span>
                      <span className={styles.gNum}>{String(index + 1).padStart(2, "0")}</span>
                    </span>
                  </button>
                </Col>
              ))}
            </Row>
          ) : (
            <div className={styles.emptyState}>
              <h2>Coming Soon</h2>
              <p>This section is being updated. Check our social media for the latest.</p>
            </div>
          )}
        </Container>
      </section>

      {lightbox !== null && (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeTabData.label} image viewer`}
          onClick={() => setLightbox(null)}
        >
          <button
            type="button"
            className={styles.lbClose}
            onClick={() => setLightbox(null)}
            aria-label="Close image viewer"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <button
            type="button"
            className={`${styles.lbNav} ${styles.lbPrev}`}
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p - 1 + activeImages.length) % activeImages.length);
            }}
            aria-label="Previous photo"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className={styles.lbContent} onClick={(e) => e.stopPropagation()}>
            <img
              src={activeImages[lightbox]}
              alt={`${activeTabData.label} — photo ${lightbox + 1}`}
            />
            <div className={styles.lbCaption}>
              <span>{activeTabData.label}</span> —{" "}
              {String(lightbox + 1).padStart(2, "0")} /{" "}
              {String(activeImages.length).padStart(2, "0")}
            </div>
          </div>

          <button
            type="button"
            className={`${styles.lbNav} ${styles.lbNext}`}
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((p) => (p + 1) % activeImages.length);
            }}
            aria-label="Next photo"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </main>
  );
}

export default function Gallery() {
  return (
    <Suspense fallback={<div style={{ minHeight: "100vh" }} />}>
      <GalleryInner />
    </Suspense>
  );
}
