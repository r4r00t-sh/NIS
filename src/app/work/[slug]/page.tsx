import Image from "next/image";
import { notFound } from "next/navigation";
import { Container, Prose } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { getWork, workItems } from "@/content/work";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return workItems.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) return {};
  return pageMetadata({
    title: item.title,
    description: item.summary,
    path: `/work/${slug}`,
  });
}

export default async function WorkDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getWork(slug);
  if (!item) notFound();

  return (
    <>
      <Section tone="cream" className="py-14 md:py-20">
        <Container>
          <p className="eyebrow text-pine-700">Sample case study</p>
          <h1 className="type-hero mt-4 max-w-[16ch]">{item.title}</h1>
          <p className="mt-4 text-text-600">
            {item.clientLabel} · {item.year}
          </p>
          <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[32px]">
            <Image src={item.image.src} alt={item.image.alt} fill className="object-cover" sizes="100vw" priority />
          </div>
        </Container>
      </Section>
      <Section tone="sand" className="py-14 md:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            <div>
              <h2 className="type-card">Problem</h2>
              <Prose className="mt-3 text-text-600">
                <p>{item.problem}</p>
              </Prose>
            </div>
            <div>
              <h2 className="type-card">Approach</h2>
              <Prose className="mt-3 text-text-600">
                <p>{item.approach}</p>
              </Prose>
            </div>
            <div>
              <h2 className="type-card">Result</h2>
              <Prose className="mt-3 text-text-600">
                <p>{item.result}</p>
              </Prose>
            </div>
          </div>
          <div className="mt-12">
            <h2 className="type-card">Tech</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {item.tech.map((tech) => (
                <li key={tech} className="rounded-full bg-lime-soft px-3 py-1 text-sm text-text-900">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-10">
            <Button href="/contact">Talk about similar work</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
