import { buildOpenGraph } from "../seo-config";

export const metadata = {
  title: "Book Appointment | Dermatologist in Nashik",
  description:
    "Book an appointment with Dr. Aditi Patil, dermatologist in Nashik, at Derma Suite Clinic. Consultation and skin & hair treatment booking. Call +91 8799505624.",
  keywords: [
    "book dermatologist appointment Nashik",
    "dermatologist in Nashik appointment",
    "skin doctor consultation Nashik",
    "Derma Suite appointment",
  ],
  alternates: { canonical: "/appointment" },
  openGraph: buildOpenGraph({
    title: "Book Appointment | Dermatologist in Nashik",
    description:
      "Book an appointment with Dr. Aditi Patil, dermatologist in Nashik. Call +91 8799505624.",
    path: "/appointment",
  }),
};

export default function AppointmentLayout({ children }: { children: React.ReactNode }) {
  return children;
}