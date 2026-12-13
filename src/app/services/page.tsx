import Link from "next/link";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { services, servicesIntro } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Website Design and Development, Custom Software and Application Development, Cybersecurity, IT Infrastructure and Cloud Solutions, and Business Automation and Digital Transformation.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero number="01" kicker={servicesIntro.eyebrow} title={servicesIntro.title} tone="cream" />
      <Section tone="sand" className="py-10 md:py-16">
        <Container>
          <ul>
            {services.map((service) => (
              <li key={service.slug} className="border-t border-line">
                <Link href={`/services/${service.slug}`} className="block py-8">
                  <p className="eyebrow text-pine-700">{service.number}</p>
                  <h2 className="type-card mt-2">{service.title}</h2>
                  <p className="mt-3 max-w-[62ch] text-text-600">{service.intro}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
