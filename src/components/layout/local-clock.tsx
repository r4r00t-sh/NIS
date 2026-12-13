"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/config/site";

export function LocalClock({ className }: { className?: string }) {
  const [label, setLabel] = useState(
    `${siteConfig.localTime.place} - --:-- ${siteConfig.localTime.abbr}`,
  );

  useEffect(() => {
    const tick = () => {
      const time = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: siteConfig.localTime.timeZone,
      }).format(new Date());
      setLabel(`${siteConfig.localTime.place} - ${time} ${siteConfig.localTime.abbr}`);
    };
    tick();
    const id = window.setInterval(tick, 30000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={className ?? "local-clock"}>
      <span className="sr-only">Local time</span>
      {label}
    </span>
  );
}
