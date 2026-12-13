import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/cn";

type LogoVariant = "onDark" | "onLight";

export function Logo({
  variant = "onDark",
  compact = false,
  className,
  priority = false,
}: {
  variant?: LogoVariant;
  compact?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const src = "/brand/nis-logo-full.png";

  return (
    <Link
      href="/"
      className={cn("logo-fade inline-flex items-center", className)}
      aria-label="NIS home"
    >
      <span className="sr-only">Nanma Info Solutions</span>
      {variant === "onLight" ? (
        <span className="flex items-center gap-2 rounded-md bg-ink-950 px-2 py-1">
          <LogoImage src={src} width={compact ? 148 : 176} priority={priority} />
        </span>
      ) : (
        <LogoImage src={src} width={compact ? 148 : 176} priority={priority} />
      )}
    </Link>
  );
}

function LogoImage({
  src,
  width,
  priority,
}: {
  src: string;
  width: number;
  priority: boolean;
}) {
  return (
    <Image
      src={src}
      alt="NIS — Technology. Innovation. Trust."
      width={590}
      height={199}
      priority={priority}
      className="h-auto w-auto"
      style={{ width, minWidth: 140, height: "auto" }}
    />
  );
}

export function LogoIcon({
  className,
  size = 32,
}: {
  className?: string;
  size?: number;
}) {
  const px = Math.max(size, 28);
  return (
    <Image
      src="/brand/nis-logo-icon.png"
      alt=""
      width={230}
      height={199}
      className={cn("h-auto", className)}
      style={{ width: px, minWidth: 28, height: "auto" }}
    />
  );
}

export function HeaderLogo({ compact = false }: { compact?: boolean }) {
  return (
    <>
      <Link href="/" className="logo-fade flex items-center gap-2 lg:hidden" aria-label="NIS home">
        <span className="inline-flex min-h-11 min-w-11 items-center justify-center overflow-visible">
          <LogoIcon size={36} />
        </span>
        <span className="font-sans text-lg font-semibold tracking-[0.14em] text-text-on-dark">NIS</span>
      </Link>
      <span className="hidden lg:block">
        <Logo variant="onDark" compact={compact} priority />
      </span>
    </>
  );
}
