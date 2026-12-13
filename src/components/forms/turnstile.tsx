"use client";

import { useEffect, useRef } from "react";
import { siteConfig } from "@/config/site";

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        options: { sitekey: string; callback: (token: string) => void },
      ) => string;
    };
  }
}

export function Turnstile({ onToken }: { onToken: (token: string) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  const key = siteConfig.turnstileSiteKey;

  useEffect(() => {
    if (!key || !ref.current) return;
    const mount = () => {
      if (ref.current && window.turnstile) {
        window.turnstile.render(ref.current, { sitekey: key, callback: onToken });
      }
    };
    if (window.turnstile) {
      mount();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = mount;
    document.head.appendChild(script);
  }, [key, onToken]);

  if (!key) return null;
  return <div ref={ref} className="mt-2" />;
}
