import { Container, Prose } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { legalPages } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms",
  description: "Terms for using the NIS website. Structure only until legal text is confirmed.",
  path: "/terms",
});

export default function TermsPage() {
  const page = legalPages.terms;
  return (
    <Section tone="cream" className="py-14 md:py-20">
      <Container>
        <p className="eyebrow text-pine-700">Legal</p>
        <h1 className="type-hero mt-4">{page.title}</h1>
        <p className="mt-3 text-text-600">Last updated: {page.updated}</p>
        <div className="mt-10 space-y-8">
          {page.sections.map((section) => (
            <Prose key={section.heading}>
              <h2 className="type-card text-text-900">{section.heading}</h2>
              <p className="mt-3 text-text-600">{section.body}</p>
            </Prose>
          ))}
        </div>
      </Container>
    </Section>
  );
}
