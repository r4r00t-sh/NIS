import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "onDark" | "onDarkSecondary";

const styles: Record<Variant, string> = {
  primary:
    "bg-pine-700 text-white hover:bg-ink-950 after:bg-brand-lime",
  secondary:
    "bg-transparent text-text-900 border-[1.5px] border-pine-700 hover:bg-sage-100",
  onDark:
    "bg-brand-lime text-ink-950 hover:bg-lime-soft",
  onDarkSecondary:
    "bg-transparent text-text-on-dark border-[1.5px] border-text-on-dark/70 hover:border-brand-lime hover:text-brand-lime",
};

export function Button({
  href,
  children,
  variant = "primary",
  className,
  type = "button",
  ...props
}: {
  href?: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  type?: "button" | "submit";
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const classes = cn(
    "relative inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold tracking-wide transition-colors after:absolute after:bottom-1.5 after:left-1/2 after:h-0.5 after:w-0 after:-translate-x-1/2 after:transition-all hover:after:w-8",
    styles[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
