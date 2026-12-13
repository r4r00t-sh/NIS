import { CareersForm } from "@/components/forms/careers-form";
import { Container, Grid, Prose } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { careersContent } from "@/content/careers";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Careers",
  description: careersContent.body,
  path: "/careers",
});

export default function CareersPage() {
  return (
    <Section tone="cream" className="py-14 md:py-20">
      <Container>
        <Grid>
          <div className="col-span-12 lg:col-span-5">
            <p className="eyebrow text-pine-700">{careersContent.eyebrow}</p>
            <h1 className="type-hero mt-4 max-w-[14ch]">{careersContent.title}</h1>
            <Prose className="mt-5 text-text-600">
              <p>{careersContent.body}</p>
            </Prose>
            <ul className="mt-6 space-y-2 text-text-600">
              {careersContent.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
          <div className="col-span-12 rounded-[28px] bg-sage-100 p-5 md:p-8 lg:col-span-6 lg:col-start-7">
            <CareersForm />
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
