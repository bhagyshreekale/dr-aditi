"use client";

import { useState } from "react";
import styles from "@/app/FAQSection.module.css";

const faqs = [
  {
    category: "General",
    badgeClass: "catRose",
    question: "What skin conditions does Dr. Aditi Patil treat?",
    answer:
      "Dr. Patil treats acne, eczema, psoriasis, rosacea, fungal infections, pigmentation disorders, hair loss (alopecia), urticaria, and skin allergies. She also manages complex chronic skin conditions and provides second opinions for difficult cases.",
  },
  {
    category: "Appointments",
    badgeClass: "catBlue",
    question: "How do I book an appointment?",
    answer:
      "You can schedule a consultation by calling the clinic, using our online booking portal, or visiting in person. We recommend booking 2–3 days in advance. For urgent concerns, same-day or next-day slots may be available — please call us directly.",
  },
  {
    category: "Appointments",
    badgeClass: "catBlue",
    question: "What should I expect during my first visit?",
    answer:
      "Your initial consultation typically lasts 20–30 minutes. Dr. Patil will review your medical history, examine the affected skin, and may recommend tests such as patch tests or dermoscopy. Please bring a list of current medications and avoid applying heavy creams to the area of concern.",
  },
  {
    category: "Cosmetic",
    badgeClass: "catGreen",
    question: "Does the clinic offer cosmetic dermatology treatments?",
    answer:
      "Yes. Dr. Patil offers Botox, dermal fillers, chemical peels, microneedling, PRP therapy for hair and skin, laser treatments for pigmentation and hair removal, and personalised medical-grade skin care regimens. A consultation is required before any cosmetic procedure.",
  },
  {
    category: "Skin Care",
    badgeClass: "catAmber",
    question: "How do I manage acne-prone skin at home?",
    answer:
      "Use a gentle, non-comedogenic cleanser twice daily and avoid scrubbing or picking at breakouts. Choose oil-free moisturisers and sunscreens. Ingredients like niacinamide, salicylic acid, and benzoyl peroxide can help — but for persistent or cystic acne, a prescription plan from Dr. Patil is strongly recommended.",
  },
  {
    category: "Skin Care",
    badgeClass: "catAmber",
    question: "Is sunscreen really necessary on cloudy or indoor days?",
    answer:
      "Absolutely. Up to 80% of UV rays penetrate clouds, and UVA rays pass through glass windows. Dr. Patil recommends a broad-spectrum SPF 30 or higher every morning, year-round, regardless of weather or whether you plan to be indoors.",
  },
  {
    category: "Billing",
    badgeClass: "catGray",
    question: "Does the clinic accept insurance?",
    answer:
      "Please carry your insurance card and a referral letter if required. Cosmetic procedures are generally not covered by insurance. Contact our front desk to confirm accepted insurers and billing details.",
  },
  {
    category: "Safety",
    badgeClass: "catCyan",
    question: "When should a mole or skin lesion be checked by a doctor?",
    answer:
      "Use the ABCDE rule — watch for Asymmetry, irregular Border, multiple Colours, Diameter larger than 6 mm, and Evolution (changes over time). If a mole bleeds, itches, or changes appearance, consult Dr. Patil promptly. Annual full-body skin checks are recommended for everyone.",
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => setOpenIndex((prev) => (prev === i ? -1 : i));

  return (
    <section className={styles.section} aria-labelledby="faq-heading">
      <div className={styles.blobTop} aria-hidden="true" />
      <div className={styles.blobBottom} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.header}>
          <span className={styles.badge}>Frequently Asked Questions</span>
          <h2 id="faq-heading" className={styles.heading}>
            Ask <em>Dr. Aditi Patil</em>
          </h2>
          <div className={styles.divider} aria-hidden="true" />
          <p className={styles.subtext}>
            Dr. Aditi Patil, MBBS, DDVL — answers to the questions we hear most
            often.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((item, i) => {
            const isOpen = openIndex === i;
            const panelId = `faq-panel-${i}`;
            const btnId = `faq-btn-${i}`;

            return (
              <div
                key={item.question}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              >
                <button
                  id={btnId}
                  type="button"
                  onClick={() => toggle(i)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className={styles.trigger}
                >
                  <span
                    className={`${styles.catBadge} ${styles.desktopBadge} ${styles[item.badgeClass]}`}
                  >
                    {item.category}
                  </span>

                  <span className={styles.question}>{item.question}</span>

                  <span className={styles.icon} aria-hidden="true">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={styles.answerWrap}
                  >
                    <span
                      className={`${styles.catBadge} ${styles.mobileBadge} ${styles[item.badgeClass]}`}
                    >
                      {item.category}
                    </span>
                    <p className={styles.answer}>{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
