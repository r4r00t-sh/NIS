import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Section tone="cream" className="py-24">
      <Container>
        <p className="eyebrow text-pine-700">00 / Missing</p>
        <h1 className="type-hero mt-4 max-w-[12ch]">This page is not here.</h1>
        <p className="mt-5 max-w-[46ch] text-text-600">
          The link may be old, or the page may have moved. You can go home, or tell us what you were looking for.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Home</Button>
          <Button href="/contact" variant="secondary">
            Talk to us
          </Button>
        </div>
      </Container>
    </Section>
  );
}
