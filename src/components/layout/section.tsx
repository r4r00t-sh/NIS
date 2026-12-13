import { cn } from "@/lib/cn";

const tones = {
  cream: "bg-cream-50 text-text-900",
  sand: "bg-sand-100 text-text-900",
  sage: "bg-sage-100 text-text-900",
  pine: "bg-pine-900 text-text-on-dark theme-dark",
  ink: "bg-ink-950 text-text-on-dark theme-dark",
} as const;

export function Section({
  children,
  tone = "cream",
  className,
  id,
  as: Tag = "section",
}: {
  children: React.ReactNode;
  tone?: keyof typeof tones;
  className?: string;
  id?: string;
  as?: "section" | "div" | "footer" | "header";
}) {
  const dark = tone === "pine" || tone === "ink";
  return (
    <Tag
      id={id}
      data-theme={dark ? "dark" : "light"}
      className={cn("w-full", tones[tone], className)}
    >
      {children}
    </Tag>
  );
}
