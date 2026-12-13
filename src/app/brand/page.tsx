import { Logo, LogoIcon } from "@/components/brand/logo";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Brand",
  description: "Internal NIS brand reference. Not for search indexing.",
  path: "/brand",
  noIndex: true,
});

const swatches = [
  ["brand-lime", "#D7FE3C"],
  ["lime-soft", "#EEF9B8"],
  ["ink-950", "#0B0F0D"],
  ["pine-900", "#10261F"],
  ["pine-700", "#1F5A47"],
  ["cream-50", "#F8F6F0"],
  ["sand-100", "#EEE9DD"],
  ["sage-100", "#E2EAD6"],
  ["text-900", "#161A18"],
  ["text-600", "#566058"],
];

export default function BrandPage() {
  return (
    <>
      <Section tone="cream" className="py-14">
        <Container>
          <p className="eyebrow text-pine-700">Internal</p>
          <h1 className="type-hero mt-3">Brand reference</h1>
          <p className="mt-4 max-w-[60ch] text-text-600">
            This page is noindex. Logo files are the supplied PNG on dark only, until SVG or charcoal variants arrive. Do not redraw or recolour the mark.
          </p>
        </Container>
      </Section>

      <Section tone="sand" className="py-14">
        <Container>
          <h2 className="type-section">Palette</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {swatches.map(([name, hex]) => (
              <div key={name} className="overflow-hidden rounded-2xl border border-line bg-cream-50">
                <div className="h-24" style={{ background: hex }} />
                <div className="p-3 text-sm">
                  <p className="font-semibold">{name}</p>
                  <p className="text-text-600">{hex}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="ink" className="py-14">
        <Container>
          <h2 className="type-section">Logo on ink</h2>
          <div className="mt-8">
            <Logo variant="onDark" />
          </div>
          <div className="mt-8 flex items-center gap-3">
            <LogoIcon size={32} />
            <span className="font-semibold tracking-[0.14em]">NIS</span>
          </div>
        </Container>
      </Section>

      <Section tone="pine" className="py-14">
        <Container>
          <h2 className="type-section">Logo on pine</h2>
          <div className="mt-8">
            <Logo variant="onDark" />
          </div>
        </Container>
      </Section>

      <Section tone="cream" className="py-14">
        <Container>
          <h2 className="type-section">Buttons, links, focus</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button>Primary on light</Button>
            <Button variant="secondary">Secondary on light</Button>
          </div>
          <p className="mt-6">
            <a className="link-light" href="/contact">
              Link on light
            </a>
          </p>
          <p className="mt-8 max-w-[60ch] text-text-600">
            Charcoal logo on cream is not shown. The only supplied lockup is white + lime, so it stays on ink or pine. A cream backing around the logo would fail the light-surface rule.
          </p>
        </Container>
      </Section>

      <Section tone="ink" className="py-14">
        <Container>
          <h2 className="type-section">On dark</h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="onDark">Primary on dark</Button>
            <Button variant="onDarkSecondary">Secondary on dark</Button>
          </div>
          <p className="mt-6">
            <a className="link-dark" href="/contact">
              Link on dark
            </a>
          </p>
        </Container>
      </Section>

      <Section tone="sage" className="py-14">
        <Container>
          <h2 className="type-section">Do and don’t</h2>
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            <div>
              <h3 className="type-card">Do</h3>
              <ul className="mt-4 space-y-2 text-text-600">
                <li>Keep header and footer dark so the white wordmark and lime tagline hold contrast.</li>
                <li>Give the mark clear space equal to the height of the N.</li>
                <li>Use the icon plus “NIS” below 140px width.</li>
                <li>Use lime as a highlighter behind dark text on light pages.</li>
              </ul>
            </div>
            <div>
              <h3 className="type-card">Don’t</h3>
              <ul className="mt-4 space-y-2 text-text-600">
                <li>Place the logo on lime, mid-tone green, busy photos without a dark overlay, or crossing gradients.</li>
                <li>Redraw, recolour or animate the mark beyond a first-load fade.</li>
                <li>Use lime text, thin lime lines or lime icons on cream or sand.</li>
                <li>Use the placeholder SVG from the coming-soon project as the official mark.</li>
              </ul>
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}
