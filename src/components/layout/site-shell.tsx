import { CustomCursor } from "@/components/motion/custom-cursor";
import { MotionProvider } from "@/components/motion/motion-provider";
import { PageWipe } from "@/components/motion/page-wipe";
import { Footer } from "@/components/layout/footer";
import { FrameHole } from "@/components/layout/frame-hole";
import { Header } from "@/components/layout/header";
import { SectionRail } from "@/components/layout/section-rail";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <MotionProvider>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-[calc(var(--frame-top)+8px)] focus:z-[40] focus:bg-brand-lime focus:px-4 focus:py-2 focus:text-ink-950"
      >
        Skip to content
      </a>
      <FrameHole />
      <Header />
      <SectionRail />
      <div className="site-window">
        <main id="main" className="site-main">
          {children}
        </main>
        <Footer />
      </div>
      <PageWipe />
      <CustomCursor />
    </MotionProvider>
  );
}
