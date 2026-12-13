import { ApproachStage } from "@/components/home/approach-stage";
import { PageHero } from "@/components/layout/page-hero";
import { approachContent } from "@/content/approach";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Approach",
  description: approachContent.steps.map((step) => step.title).join(", "),
  path: "/approach",
});

export default function ApproachPage() {
  return (
    <>
      <PageHero number="01" kicker="Approach" title={approachContent.title} tone="sage" />
      <ApproachStage page />
    </>
  );
}
