import { SlabArt } from "@/components/brand/slab-art";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";

export function PageHero({
  number,
  kicker,
  title,
  marker,
  children,
  tone = "cream",
}: {
  number: string;
  kicker: string;
  title: string;
  marker?: string;
  children?: React.ReactNode;
  tone?: "cream" | "sand" | "sage" | "pine" | "ink";
}) {
  const dark = tone === "pine" || tone === "ink";
  const parts = marker && title.includes(marker) ? title.split(marker) : null;

  return (
    <Section tone={tone} className="relative overflow-hidden py-16 md:py-24">
      <div className="pointer-events-none absolute top-16 right-[-8%] hidden w-[38vw] max-w-xl opacity-90 lg:block">
        <SlabArt kind="menu" />
      </div>
      <Container className="relative z-10">
        <p className={`eyebrow ${dark ? "text-brand-lime" : "text-pine-700"}`}>
          {number} / {kicker}
        </p>
        <h1 className="type-hero mt-5 max-w-[16ch]">
          {parts ? (
            <>
              {parts[0]}
              <span className="mark">{marker}</span>
              {parts[1]}
            </>
          ) : (
            title
          )}
        </h1>
        {children ? <div className="mt-6 max-w-[62ch]">{children}</div> : null}
        <div className="slab-divider mt-10" aria-hidden="true" />
      </Container>
    </Section>
  );
}
