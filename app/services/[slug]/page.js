import servicesData from "../../data/servicesData";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container, Row, Col } from "react-bootstrap";
import { SITE, buildOpenGraph, createServiceSlug } from "../../seo-config";

export async function generateStaticParams() {
  return servicesData.map((service) => ({
    slug: createServiceSlug(service.title),
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = servicesData.find(
    (s) => createServiceSlug(s.title) === slug
  );

  if (!service) return {};

  const title = `${service.title} in Nashik`;
  const description = `${service.title} treatment in Nashik by Dr. Aditi Patil. ${service.description} Book an appointment at Derma Suite, Nashik.`;

  return {
    title,
    description,
    keywords: [
      `${service.title} in Nashik`,
      `${service.title} treatment Nashik`,
      `${service.title} cost Nashik`,
      `dermatologist Nashik`,
    ],
    alternates: { canonical: `/services/${slug}` },
    openGraph: buildOpenGraph({
      title,
      description,
      path: `/services/${slug}`,
    }),
  };
}

export default async function ServiceDetail({ params }) {
  const { slug } = await params;
  const service = servicesData.find(
    (s) => createServiceSlug(s.title) === slug
  );

  if (!service) notFound();

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} in Nashik`,
    description: service.description,
    areaServed: {
      "@type": "City",
      name: SITE.city,
    },
    provider: {
      "@type": "MedicalClinic",
      name: SITE.name,
      url: SITE.url,
      telephone: SITE.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress:
          "Office No. 4, Dharmaraj Plaza, Old Gangapur Naka, Beside Adgonkar Gold",
        addressLocality: SITE.city,
        addressRegion: SITE.state,
        postalCode: SITE.pincode,
        addressCountry: "IN",
      },
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <Container className="py-5">
        <Row className="mb-4">
          <Col>
            <Link href="/services" className="service-link">
              ← Back to All Services
            </Link>
          </Col>
        </Row>

        <Row className="mb-4">
          <Col>
            <span className="ds-eyebrow">Derma Suite Treatment</span>
            <h1 className="service-category-title mb-0">
              {service.title} in Nashik
            </h1>
          </Col>
        </Row>

        <Row className="gy-4">
          <Col lg={5} md={6} xs={12}>
            <div className="mb-4 overflow-hidden rounded-4 border shadow-sm">
              <Image
                src={service.image}
                width={500}
                height={380}
                alt={`${service.title} treatment in Nashik by Dr. Aditi Patil`}
                className="img-fluid"
                style={{ objectFit: "cover", width: "100%", height: "auto" }}
                priority
              />
            </div>

            <div
              className="p-4 rounded-4 border"
              style={{
                background: "var(--ds-surface)",
                borderColor: "var(--ds-border)",
              }}
            >
              <h2 className="h5 mb-3 fw-bold">Quick Information</h2>
              <p className="mb-2">
                <strong>Duration:</strong> {service.duration}
              </p>
              <p className="mb-3">
                <strong>Sessions:</strong> {service.sessions}
              </p>
              {service.idealFor && service.idealFor.length > 0 && (
                <div className="mb-4">
                  <strong>Ideal For:</strong>
                  <div className="d-flex flex-wrap mt-2">
                    {service.idealFor.map((tag, index) => (
                      <span key={index} className="service-highlight-badge">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <Link href="/appointment" className="ds-btn-primary w-100">
                Book Consultation
              </Link>
            </div>
          </Col>

          <Col lg={7} md={6} xs={12}>
            <section className="mb-4">
              <h2 className="h4 fw-bold mb-2">Overview</h2>
              <p style={{ color: "var(--ds-text)", lineHeight: 1.75 }}>
                {service.description}
              </p>
            </section>

            <section className="mb-4">
              <h2 className="h4 fw-bold mb-2">Key Benefits</h2>
              <ul className="service-category-list">
                {service.benefits.map((b, i) => (
                  <li key={i} className="mb-1">
                    {b}
                  </li>
                ))}
              </ul>
            </section>

            {service.aftercare && (
              <section className="mb-4">
                <h2 className="h4 fw-bold mb-2">After Care</h2>
                <ul className="service-category-list">
                  {service.aftercare.map((a, i) => (
                    <li key={i} className="mb-1">
                      {a}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {service.disadvantages && (
              <section
                className="p-4 rounded-4 border-start border-4"
                style={{
                  background: "#fef2f2",
                  borderColor: "#b91c1c",
                }}
              >
                <h2 className="h5 fw-bold mb-2" style={{ color: "#991b1b" }}>
                  What to Expect (Side Effects)
                </h2>
                <ul className="mb-0 ps-3" style={{ color: "#7f1d1d" }}>
                  {service.disadvantages.map((d, i) => (
                    <li key={i} className="mb-1">
                      {d}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </Col>
        </Row>
      </Container>
    </main>
  );
}
