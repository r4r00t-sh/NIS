"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { BackToTop } from "@/components/layout/back-to-top";
import { LocalClock } from "@/components/layout/local-clock";
import { Magnetic } from "@/components/ui/magnetic";
import { TextRoll } from "@/components/ui/text-roll";
import { company } from "@/content/company";
import { services } from "@/content/services";
import { formattedAddress, siteConfig, whatsappHref } from "@/config/site";

export function Footer() {
  const [year] = useState(() => new Date().getFullYear());
  const socials = [
    { name: "LinkedIn", href: siteConfig.socials.linkedin },
    { name: "Instagram", href: siteConfig.socials.instagram },
    { name: "X", href: siteConfig.socials.x },
  ];
  const marquee = [...siteConfig.marqueePhrases, ...siteConfig.marqueePhrases];

  return (
    <footer data-theme="dark" className="site-footer relative overflow-hidden bg-ink-950 text-text-on-dark">
      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {marquee.map((phrase, index) => (
            <span key={`${phrase}-${index}`} className="marquee__item">
              {phrase}
              <span className="mx-4">-</span>
            </span>
          ))}
        </div>
      </div>
      <p className="sr-only">{siteConfig.marqueePhrases.join(", ")}</p>

      <div className="site-container relative z-10 pt-12 pb-16 md:pt-16 md:pb-20">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-5xl">
            <p className="font-display text-[clamp(2rem,5vw,4.4rem)] font-light leading-[1.05]">
              {siteConfig.footerCta}
            </p>
            <a href={`mailto:${siteConfig.email}`} className="footer-email mt-4 inline-flex max-w-full items-start gap-3">
              <span className="footer-email__text font-display text-[clamp(1.6rem,6vw,5.2rem)] font-light leading-none">
                <EmailText email={siteConfig.email} />
              </span>
              <span className="footer-email__arrow mt-2 text-2xl" aria-hidden="true">
                ↗
              </span>
            </a>
          </div>
          <BackToTop />
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <FooterColumn title="Explore" links={siteConfig.nav} />
          <FooterColumn
            title="Services"
            links={services.map((service) => ({
              href: `/services/${service.slug}`,
              label: service.title,
            }))}
          />
          <div>
            <div className="hidden md:block">
              <p className="font-display text-2xl font-light">Contact</p>
              <ContactList />
            </div>
            <details className="footer-acc md:hidden">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-display text-2xl font-light [&::-webkit-details-marker]:hidden">
                Contact
              </summary>
              <ContactList />
            </details>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {socials.map((item) =>
            item.href ? (
              <Magnetic key={item.name}>
                <a href={item.href} className="social-btn" aria-label={item.name}>
                  {item.name.slice(0, 2)}
                </a>
              </Magnetic>
            ) : (
              <span key={item.name} className="social-btn social-btn--pending" title={`${item.name} [CONFIRM]`}>
                {item.name.slice(0, 2)}
                <span className="sr-only">{item.name} [CONFIRM]</span>
              </span>
            ),
          )}
          <LocalClock className="inline-flex min-h-11 items-center rounded-full border border-line-dark px-3 text-sm text-text-on-dark-muted" />
        </div>

        <div className="mt-12 flex flex-col gap-5 border-t border-line-dark pt-8 md:flex-row md:items-end md:justify-between">
          <div>
            <Logo variant="onDark" compact />
            <p className="mt-4 font-display text-xl font-light text-text-on-dark">{company.taglineLine}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-sm text-text-on-dark-muted">
            <p>
              © {year} {siteConfig.legalName}
            </p>
            <Link href="/privacy" className="min-h-11 content-center hover:text-brand-lime">
              Privacy
            </Link>
            <Link href="/terms" className="min-h-11 content-center hover:text-brand-lime">
              Terms
            </Link>
            <Link href="/cookies" className="min-h-11 content-center hover:text-brand-lime">
              Cookies
            </Link>
          </div>
        </div>
      </div>

      <p className="footer-wordmark" aria-hidden="true">
        NIS
      </p>
    </footer>
  );
}

function EmailText({ email }: { email: string }) {
  const at = email.indexOf("@");
  if (at < 0) return email;
  return (
    <>
      {email.slice(0, at + 1)}
      <wbr />
      {email.slice(at + 1)}
    </>
  );
}

function ContactList() {
  return (
    <ul className="mt-4 space-y-2 text-text-on-dark-muted">
      <li>
        <a className="footer-link" href={`mailto:${siteConfig.email}`}>
          <TextRoll><EmailText email={siteConfig.email} /></TextRoll>
        </a>
      </li>
      <li>
        <a className="footer-link" href={`mailto:${siteConfig.supportEmail}`}>
          <TextRoll><EmailText email={siteConfig.supportEmail} /></TextRoll>
        </a>
      </li>
      <li>
        <a className="footer-link" href={`tel:${siteConfig.phoneTel}`}>
          <TextRoll>{siteConfig.phoneDisplay}</TextRoll>
        </a>
      </li>
      <li>
        <a className="footer-link" href={whatsappHref()}>
          <TextRoll>WhatsApp</TextRoll>
        </a>
      </li>
      <li className="pt-2">{formattedAddress()}</li>
      {siteConfig.hours.startsWith("[CONFIRM]") ? null : <li>{siteConfig.hours}</li>}
    </ul>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { href: string; label: string }[];
}) {
  const list = (
    <ul className="mt-4 space-y-2">
      {links.map((item) => (
        <li key={item.href}>
          <Link href={item.href} className="footer-link">
            <TextRoll>{item.label}</TextRoll>
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <div className="hidden md:block">
        <p className="font-display text-2xl font-light">{title}</p>
        {list}
      </div>
      <details className="footer-acc md:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-display text-2xl font-light [&::-webkit-details-marker]:hidden">
          {title}
        </summary>
        {list}
      </details>
    </div>
  );
}
