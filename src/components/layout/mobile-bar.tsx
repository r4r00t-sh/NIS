import { siteConfig, whatsappHref } from "@/config/site";

export function MobileBar() {
  return (
    <div
      data-theme="dark"
      className="mobile-bar fixed inset-x-0 bottom-0 z-40 border-t border-line-dark bg-ink-950 pb-[env(safe-area-inset-bottom)] md:hidden"
    >
      <nav className="grid h-[var(--mobile-bar-h)] grid-cols-3 text-sm" aria-label="Quick contact">
        <a
          href={`tel:${siteConfig.phoneTel}`}
          className="flex min-h-11 items-center justify-center text-text-on-dark"
        >
          Call
        </a>
        <a
          href={whatsappHref()}
          className="flex min-h-11 items-center justify-center text-text-on-dark"
        >
          WhatsApp
        </a>
        <a href="/contact" className="flex min-h-11 items-center justify-center font-semibold text-brand-lime">
          Talk to us
        </a>
      </nav>
    </div>
  );
}
