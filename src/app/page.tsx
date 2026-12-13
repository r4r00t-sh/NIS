import { ApproachStage } from "@/components/home/approach-stage";
import { Audience } from "@/components/home/audience";
import { Closing } from "@/components/home/closing";
import { Hero } from "@/components/home/hero";
import { Intro } from "@/components/home/intro";
import { Philosophy } from "@/components/home/philosophy";
import { ServicesStory } from "@/components/home/services-story";
import { Vision } from "@/components/home/vision";
import { WhyStack } from "@/components/home/why-stack";
import { company } from "@/content/company";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: `${siteConfig.name} — ${company.headline}`,
  description: siteConfig.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <ServicesStory />
      <WhyStack />
      <ApproachStage />
      <Vision />
      <Audience />
      <Philosophy />
      <Closing />
    </>
  );
}
