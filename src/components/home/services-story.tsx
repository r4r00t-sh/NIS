"use client";

import Link from "next/link";
import { SlabArt } from "@/components/brand/slab-art";
import { HorizontalTrack } from "@/components/home/horizontal-track";
import { services } from "@/content/services";
import { cn } from "@/lib/cn";

export function ServicesStory() {
  return (
    <HorizontalTrack id="services" panelCount={services.length}>
      {services.map((service, index) => {
        const dark = service.tone === "pine" || service.tone === "ink";
        return (
          <article
            key={service.slug}
            data-panel={index}
            data-theme={dark ? "dark" : "light"}
            data-cursor="view"
            className={cn("svc-panel", `svc-panel--${service.tone}`, dark && "theme-dark")}
          >
            <div className="svc-panel__copy">
              <p className="eyebrow">{`02 / ${service.number}`}</p>
              <h2 className="type-section mt-4 max-w-[16ch]">{service.title}</h2>
              <p className="mt-4 max-w-[48ch]">{service.intro}</p>
              <ul className="svc-caps mt-6">
                {service.capabilities.map((item, capIndex) => (
                  <li key={`${item}-${capIndex}`}>
                    <span className="svc-tick" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <details className="svc-acc md:hidden">
                <summary>See capabilities</summary>
                <ul className="mt-3 space-y-2">
                  {service.capabilities.map((item, capIndex) => (
                    <li key={`m-${item}-${capIndex}`}>{item}</li>
                  ))}
                </ul>
              </details>
              <Link href={`/services/${service.slug}`} className={cn("mt-6 inline-flex min-h-11 items-center", dark ? "link-dark" : "link-light")}>
                View service
              </Link>
            </div>
            <div className="svc-panel__art">
              <SlabArt kind={service.slab} />
            </div>
          </article>
        );
      })}
    </HorizontalTrack>
  );
}
