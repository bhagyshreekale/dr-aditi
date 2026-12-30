"use client";
import { useState } from "react";
import { Container, Row, Col } from "react-bootstrap";
import styles from "../app/FeedbackForm.module.css";

const ratingCategories = [
  "Wait time",
  "Doctor's explanation",
  "Treatment outcome",
  "Staff behaviour",
  "Clinic cleanliness",
];
const visitTypes = [
  "In-person consultation",
  "Cosmetic procedure",
  "Follow-up",
  "Online consultation",
];
const initialCategoryRatings = {
  "Wait time": 0,
  "Doctor's explanation": 0,
  "Treatment outcome": 0,
  "Staff behaviour": 0,
  "Clinic cleanliness": 0,
};

function StarRating({ value, onChange, label }) {
  const [hovered, setHovered] = useState(0);
  return (
    <div className={styles.stars} role="radiogroup" aria-label={label}>
      {[1, 2, 3, 4, 5].map((star) => {
        const active = (hovered || value) >= star;
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={value === star}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            className={styles.starBtn}
            aria-label={`${label}: ${star} out of 5 stars`}
          >
            <svg
              viewBox="0 0 20 20"
              width="24"
              height="24"
              fill={active ? "#c25641" : "none"}
              stroke={active ? "#c25641" : "#9ca3af"}
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 0 0 .95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 0 0-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 0 0-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 0 0-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 0 0 .951-.69l1.07-3.292z" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}

export default function FeedbackForm() {
  const [overall, setOverall] = useState(0);
  const [ratings, setRatings] = useState(initialCategoryRatings);
  const [visitType, setVisitType] = useState("");
  const [wellDone, setWellDone] = useState("");
  const [improve, setImprove] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!visitType) {
      setError("Please select your type of visit before submitting.");
      return;
    }
    if (overall === 0) {
      setError("Please give an overall star rating for your experience.");
      return;
    }
    setError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setOverall(0);
    setRatings(initialCategoryRatings);
    setVisitType("");
    setWellDone("");
    setImprove("");
    setError("");
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <section className={styles.section} aria-live="polite">
        <Container>
          <Row className="justify-content-center">
            <Col xs={12} md={6} className="text-center">
              <div className={styles.successIcon} aria-hidden="true">✓</div>
              <h2 className={styles.successTitle}>Thank You!</h2>
              <p className={styles.successText}>
                Your feedback has been recorded locally for this session. To
                share urgent feedback directly with the clinic, please call{" "}
                <a href="tel:+918799505624">+91 8799505624</a>.
              </p>
              <p className={styles.successSig}>— Dr. Aditi Patil &amp; Team</p>
              <button
                type="button"
                onClick={handleReset}
                className={styles.retakeLink}
              >
                Submit another response
              </button>
            </Col>
          </Row>
        </Container>
      </section>
    );
  }

  return (
    <section className={styles.section} aria-labelledby="feedback-heading">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12} md={8} className="text-center">
            <span className={styles.badge}>Patient Feedback</span>
            <h2 id="feedback-heading" className={styles.heading}>
              Share Your <em>Feedback</em>
            </h2>
            <p className={styles.subtext}>
              Your feedback helps Dr. Patil&apos;s team improve care. It is used
              internally and is not published.
            </p>
          </Col>
        </Row>

        <Row className="justify-content-center mt-5">
          <Col xs={12} md={9} lg={8}>
            <form onSubmit={handleSubmit} className={styles.formCard} noValidate>
              {error && (
                <div className={styles.errorBanner} role="alert">
                  {error}
                </div>
              )}

              <div className={styles.fieldGroup}>
                <p className={styles.fieldLabel} id="visit-type-label">
                  Type of Visit <span className={styles.req}>*</span>
                </p>
                <div
                  className={styles.pillGroup}
                  role="group"
                  aria-labelledby="visit-type-label"
                >
                  {visitTypes.map((v) => (
                    <button
                      key={v}
                      type="button"
                      aria-pressed={visitType === v}
                      onClick={() => {
                        setVisitType(v);
                        if (error) setError("");
                      }}
                      className={`${styles.pillBtn} ${
                        visitType === v ? styles.pillActive : ""
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div className={styles.fieldGroup}>
                <p className={styles.fieldLabel}>
                  Overall Experience <span className={styles.req}>*</span>
                </p>
                <StarRating
                  label="Overall Experience"
                  value={overall}
                  onChange={(val) => {
                    setOverall(val);
                    if (error) setError("");
                  }}
                />
                {overall > 0 && (
                  <p className={styles.ratingWord}>
                    {["", "Poor", "Fair", "Good", "Very good", "Excellent!"][overall]}
                  </p>
                )}
              </div>

              <div className={styles.fieldGroup}>
                <p className={styles.fieldLabel}>Rate Each Aspect (Optional)</p>
                <div className={styles.categoryGrid}>
                  {ratingCategories.map((cat) => (
                    <div key={cat} className={styles.categoryRow}>
                      <span className={styles.categoryName}>{cat}</span>
                      <StarRating
                        label={cat}
                        value={ratings[cat]}
                        onChange={(v) =>
                          setRatings((r) => ({ ...r, [cat]: v }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </div>

              <Row className="g-3">
                <Col xs={12} md={6}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="feedback-well-done" className={styles.fieldLabel}>
                      What did we do well?
                    </label>
                    <textarea
                      id="feedback-well-done"
                      value={wellDone}
                      onChange={(e) => setWellDone(e.target.value)}
                      rows={4}
                      placeholder="Share what you appreciated most..."
                      className={styles.textarea}
                    />
                  </div>
                </Col>
                <Col xs={12} md={6}>
                  <div className={styles.fieldGroup}>
                    <label htmlFor="feedback-improve" className={styles.fieldLabel}>
                      What could we improve?
                    </label>
                    <textarea
                      id="feedback-improve"
                      value={improve}
                      onChange={(e) => setImprove(e.target.value)}
                      rows={4}
                      placeholder="Any suggestions are welcome..."
                      className={styles.textarea}
                    />
                  </div>
                </Col>
              </Row>

              <button type="submit" className={styles.submitBtn}>
                Submit Feedback →
              </button>
            </form>
          </Col>
        </Row>
      </Container>
    </section>
  );
}
