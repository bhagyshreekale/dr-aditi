"use client";

import { useState } from "react";
import { FaFacebookF, FaInstagram, FaWhatsapp, FaShareAlt, FaTimes } from "react-icons/fa";

export default function FloatingSocial() {
  const [open, setOpen] = useState(false);

  return (
    <div className={`floating-social ${open ? "is-open" : ""}`} aria-label="Social media quick links">
      <div className="floating-social-items">
        <a
          href="https://www.facebook.com/61555933678022"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn facebook"
          aria-label="Follow Derma Suite on Facebook"
          title="Facebook"
        >
          <FaFacebookF aria-hidden="true" />
        </a>

        <a
          href="https://www.instagram.com/dr_aditipatil/"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn instagram"
          aria-label="Follow Dr. Aditi Patil on Instagram"
          title="Instagram"
        >
          <FaInstagram aria-hidden="true" />
        </a>

        <a
          href="https://wa.me/918799505624"
          target="_blank"
          rel="noopener noreferrer"
          className="social-btn whatsapp"
          aria-label="Chat with Derma Suite on WhatsApp"
          title="WhatsApp"
        >
          <FaWhatsapp aria-hidden="true" />
        </a>
      </div>

      <button
        type="button"
        className="social-btn social-toggle-btn"
        aria-label={open ? "Close quick contact links" : "Open quick contact links"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? <FaTimes aria-hidden="true" /> : <FaShareAlt aria-hidden="true" />}
      </button>
    </div>
  );
}
