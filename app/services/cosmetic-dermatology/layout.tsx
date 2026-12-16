import { buildOpenGraph } from "../../seo-config";

export const metadata = {
  title: "Cosmetic Dermatology in Nashik | Botox, Fillers & Peels",
  description:
    "Cosmetic dermatology treatments in Nashik at Derma Suite, including Botox, dermal fillers, chemical peels, skin rejuvenation and anti-aging care by Dr. Aditi Patil.",
  keywords: [
    "cosmetic dermatologist in Nashik",
    "botox in Nashik",
    "dermal fillers Nashik",
    "cosmetic treatment Nashik",
    "anti aging treatment Nashik",
  ],
  alternates: { canonical: "/services/cosmetic-dermatology" },
  openGraph: buildOpenGraph({
    title: "Cosmetic Dermatology in Nashik | Botox, Fillers & Peels",
    description:
      "Cosmetic dermatology treatments in Nashik at Derma Suite — Botox, dermal fillers, chemical peels and skin rejuvenation by Dr. Aditi Patil.",
    path: "/services/cosmetic-dermatology",
  }),
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}