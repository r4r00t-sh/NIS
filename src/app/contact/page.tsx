import { ContactForm } from "@/components/forms/contact-form";
import { PageHero } from "@/components/layout/page-hero";
import { Container, Grid } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { formattedAddress, siteConfig, whatsappHref } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Talk to Nanma Info Solutions by form, email, phone or WhatsApp.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHero number="04" kicker="Contact" title="Talk to us." tone="cream">
        <p className="text-text-600">{siteConfig.email}</p>
      </PageHero>
      <Section tone="sand" className="py-14 md:py-20">
        <Container>
          <Grid>
            <div className="col-span-12 lg:col-span-5">
              <ul className="space-y-3">
                <li>
                  <a className="link-light" href={`mailto:${siteConfig.email}`}>
                    {siteConfig.email}
                  </a>
                </li>
                <li>
                  <a className="link-light" href={`mailto:${siteConfig.supportEmail}`}>
                    {siteConfig.supportEmail}
                  </a>
                </li>
                <li>
                  <a className="link-light" href={`tel:${siteConfig.phoneTel}`}>
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a className="link-light" href={whatsappHref()}>
                    WhatsApp
                  </a>
                </li>
                <li className="text-text-600">{formattedAddress()}</li>
                {siteConfig.hours.startsWith("[CONFIRM]") ? null : (
                  <li className="text-text-600">{siteConfig.hours}</li>
                )}
              </ul>
            </div>
            <div className="col-span-12 rounded-[16px] bg-cream-50 p-5 md:p-8 lg:col-span-6 lg:col-start-7">
              <ContactForm />
            </div>
          </Grid>
        </Container>
      </Section>
    </>
  );
}
