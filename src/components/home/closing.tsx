import { ContactForm } from "@/components/forms/contact-form";
import { TalkButton } from "@/components/layout/talk-button";
import { company } from "@/content/company";
import { siteConfig, whatsappHref } from "@/config/site";

export function Closing() {
  return (
    <section id="contact" data-theme="dark" className="closing theme-dark">
      <div className="site-container grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="eyebrow text-brand-lime">Close</p>
          <h2 className="type-hero mt-4 max-w-[14ch]">{company.cta}</h2>
          <p className="mt-5 max-w-[46ch] text-text-on-dark-muted">{company.ctaBody}</p>
          <p className="mt-4 max-w-[42ch]">{company.ctaPrompt}</p>
          <div className="mt-8">
            <TalkButton large />
          </div>
          <ul className="mt-8 space-y-2">
            <li>
              <a className="link-dark" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </li>
            <li>
              <a className="link-dark" href={`mailto:${siteConfig.supportEmail}`}>
                {siteConfig.supportEmail}
              </a>
            </li>
            <li>
              <a className="link-dark" href={`tel:${siteConfig.phoneTel}`}>
                {siteConfig.phoneDisplay}
              </a>
            </li>
            <li>
              <a className="link-dark" href={whatsappHref()}>
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
        <div className="self-start rounded-[16px] bg-cream-50 p-5 text-text-900 md:p-8 lg:col-span-6">
          <ContactForm compact />
        </div>
      </div>
    </section>
  );
}
