import { PageHero } from "@/components/layout/page-hero";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Vision } from "@/components/home/vision";
import { company } from "@/content/company";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description: company.aboutParagraphs[0],
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero number="01" kicker="About" title={company.aboutTitle} marker="forward" tone="cream">
        <p className="text-text-600">{company.aboutStory[0]}</p>
      </PageHero>
      <Section tone="sand" className="py-16 md:py-24">
        <Container>
          {company.aboutStory.map((paragraph) => (
            <p key={paragraph} className="mt-6 max-w-[62ch] text-text-600 first:mt-0">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>
      <Vision />
    </>
  );
}
