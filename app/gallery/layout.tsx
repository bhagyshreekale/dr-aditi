import { buildOpenGraph } from "../seo-config";

export const metadata = {
  title: "Gallery",
  description:
    "View photos of Derma Suite dermatology clinic in Nashik, including the clinic facilities and treatment rooms, by Dr. Aditi Patil.",
  keywords: [
    "Derma Suite gallery",
    "dermatology clinic photos Nashik",
    "skin clinic Nashik photos",
  ],
  alternates: { canonical: "/gallery" },
  openGraph: buildOpenGraph({
    title: "Gallery",
    description:
      "View photos of Derma Suite dermatology clinic in Nashik, including clinic facilities and treatment rooms.",
    path: "/gallery",
  }),
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}