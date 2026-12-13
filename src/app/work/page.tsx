import { Container, Prose } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { WorkGrid } from "@/components/work/work-grid";
import { workIntro } from "@/content/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Work",
  description: workIntro.body,
  path: "/work",
});

export default function WorkPage() {
  return (
    <Section tone="cream" className="py-14 md:py-20">
      <Container>
        <p className="eyebrow text-pine-700">{workIntro.eyebrow}</p>
        <h1 className="type-hero mt-4 max-w-[14ch]">{workIntro.title}</h1>
        <Prose className="mt-6 text-text-600">
          <p>{workIntro.body}</p>
        </Prose>
        <div className="mt-10">
          <WorkGrid />
        </div>
      </Container>
    </Section>
  );
}
