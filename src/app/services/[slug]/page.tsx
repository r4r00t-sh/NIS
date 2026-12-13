import Link from "next/link";
import { notFound } from "next/navigation";
import { SlabArt } from "@/components/brand/slab-art";
import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { getService, services } from "@/content/services";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.intro,
    path: `/services/${slug}`,
  });
}

export default async function ServiceDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = services.filter((item) => item.slug !== service.slug);

  return (
    <>
      <PageHero number={service.number} kicker="Service" title={service.title} tone="cream">
        <p className="text-text-600">{service.intro}</p>
      </PageHero>
      <Section tone="sand" className="py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="type-section">Capabilities</h2>
            <ul className="mt-8 space-y-4">
              {service.capabilities.map((item, index) => (
                <li key={`${item}-${index}`} className="cap-line border-t border-line pt-4">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="min-h-80">
            <SlabArt kind={service.slab} />
          </div>
        </Container>
      </Section>
      <Section tone="cream" className="overflow-hidden py-16">
        <Container>
          <h2 className="type-section">Related services</h2>
        </Container>
        <div className="mt-8 flex gap-4 overflow-x-auto px-[var(--site-pad)] pb-4 [scroll-snap-type:x_mandatory]">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/services/${item.slug}`}
              className="min-w-[78vw] snap-start rounded-2xl bg-sand-100 p-6 md:min-w-[32vw]"
            >
              <p className="eyebrow text-pine-700">{item.number}</p>
              <h3 className="type-card mt-3">{item.title}</h3>
              <p className="mt-3 text-text-600">{item.intro}</p>
            </Link>
          ))}
        </div>
      </Section>
    </>
  );
}
