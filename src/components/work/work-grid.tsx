"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { workFilters, workItems } from "@/content/work";

export function WorkGrid() {
  const [filter, setFilter] = useState<(typeof workFilters)[number]["id"]>("all");
  const items = useMemo(
    () => (filter === "all" ? workItems : workItems.filter((item) => item.sector === filter)),
    [filter],
  );

  return (
    <div>
      <div className="mb-8 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Filter work">
        {workFilters.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={filter === item.id}
            className={`min-h-11 shrink-0 rounded-full px-4 text-sm font-semibold ${
              filter === item.id ? "bg-pine-700 text-white" : "border border-line bg-cream-50"
            }`}
            onClick={() => setFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="site-grid">
        {items.map((item) => (
          <Link key={item.slug} href={`/work/${item.slug}`} className="col-span-12 md:col-span-6 xl:col-span-4">
            <article>
              <div className="relative aspect-[16/11] overflow-hidden rounded-[28px] bg-sand-100">
                <Image src={item.image.src} alt={item.image.alt} fill className="object-cover" sizes="(max-width: 768px) 100vw, 40vw" />
              </div>
              <p className="eyebrow mt-4 text-pine-700">Sample</p>
              <h2 className="type-card mt-2">{item.title}</h2>
              <p className="mt-2 text-text-600">{item.summary}</p>
            </article>
          </Link>
        ))}
      </div>
    </div>
  );
}
