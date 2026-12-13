"use client";

import Link from "next/link";
import { Magnetic } from "@/components/ui/magnetic";
import { TextRoll } from "@/components/ui/text-roll";
import { cn } from "@/lib/cn";

export function TalkButton({
  href = "/contact",
  className,
  large = false,
}: {
  href?: string;
  className?: string;
  large?: boolean;
}) {
  return (
    <Magnetic>
      <Link
        href={href}
        aria-label="Talk to us"
        className={cn(
          "talk-btn group inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-lime px-4 text-[15px] font-semibold text-ink-950",
          large ? "min-h-14 px-6 text-lg" : "",
          className,
        )}
      >
        <TextRoll>Talk to us</TextRoll>
        <svg
          className="talk-btn__arrow h-4 w-4 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
          aria-hidden="true"
        >
          <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </Magnetic>
  );
}
