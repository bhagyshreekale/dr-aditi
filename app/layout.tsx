import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./globals.css";
import FloatingSocial from "@/components/FloatingSocial";
import ChatWidget from "@/components/ChatWidget";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeProvider } from "@/context/ThemeContext";

import { Playfair_Display, Inter } from "next/font/google";
import { SITE, BASE_KEYWORDS, buildOpenGraph } from "./seo-config";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
});

const homeTitle =
  "Dermatologist in Nashik | Dr. Aditi Patil | Derma Suite Clinic";
const homeDescription =
  "Derma Suite is a dermatology and cosmetology clinic in Nashik led by Dr. Aditi Patil (MBBS, DDVL). Treatments include acne, hair loss, laser, and cosmetic dermatology. Book an appointment: +91 8799505624";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: homeTitle,
    template: `%s | Derma Suite Clinic Nashik`,
  },
  description: homeDescription,
  keywords: BASE_KEYWORDS,
  alternates: {
    canonical: "/",
  },
  openGraph: buildOpenGraph({
    title: homeTitle,
    description: homeDescription,
    path: "/",
  }),
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [SITE.logo],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
};

const clinicJsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "@id": `${SITE.url}/#clinic`,
  name: SITE.name,
  alternateName: SITE.shortName,
  url: SITE.url,
  logo: SITE.logo,
  image: `${SITE.url}/images/gallery/dr-aditi-about.jpg`,
  description:
    "Dermatology and cosmetology clinic in Nashik offering medical dermatology, surgical dermatology, laser and aesthetic treatments by Dr. Aditi Patil.",
  telephone: SITE.phone,
  email: SITE.email,
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Office No. 4, Dharmaraj Plaza, Old Gangapur Naka, Beside Adgonkar Gold",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    postalCode: SITE.pincode,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: SITE.geo.latitude,
    longitude: SITE.geo.longitude,
  },
  areaServed: {
    "@type": "City",
    name: SITE.city,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "10:00",
      closes: "19:00",
    },
  ],
  priceRange: "₹₹",
  medicalSpecialty: "Dermatology",
  founder: {
    "@id": `${SITE.url}/#physician`,
  },
  employee: {
    "@id": `${SITE.url}/#physician`,
  },
  hasMap: `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}`,
  availableService: [
    { "@type": "MedicalProcedure", name: "Medical Dermatology" },
    { "@type": "MedicalProcedure", name: "Cosmetic Dermatology" },
    { "@type": "MedicalProcedure", name: "Laser Treatment" },
    { "@type": "MedicalProcedure", name: "Dermatosurgery" },
  ],
  sameAs: [
    "https://www.instagram.com/dr_aditipatil/",
    "https://www.facebook.com/61555933678022",
    "https://youtube.com/@draditipatil",
  ],
};

const physicianJsonLd = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "@id": `${SITE.url}/#physician`,
  name: SITE.doctorName,
  url: `${SITE.url}/about/`,
  image: `${SITE.url}/images/gallery/dr-aditi-about.jpg`,
  description:
    "Dr. Aditi Patil is a registered medical practitioner (MBBS, DDVL) practising dermatology at Derma Suite, Nashik.",
  telephone: SITE.phone,
  medicalSpecialty: "Dermatology",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Office No. 4, Dharmaraj Plaza, Old Gangapur Naka, Beside Adgonkar Gold",
    addressLocality: SITE.city,
    addressRegion: SITE.state,
    postalCode: SITE.pincode,
    addressCountry: "IN",
  },
  worksFor: {
    "@id": `${SITE.url}/#clinic`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(clinicJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(physicianJsonLd),
          }}
        />
      </head>
      <body className={`${playfair.variable} ${inter.variable}`}>
        <ThemeProvider>
          <a href="#main-content" className="skip-link">
            Skip to main content
          </a>
          <Navbar />

          <div id="main-content" className="ds-page-shell" tabIndex={-1}>
            {children}
          </div>

          <Footer />
          <FloatingSocial />
          <ChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
