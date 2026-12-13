import { cn } from "@/lib/cn";

export function Field({
  label,
  error,
  children,
  htmlFor,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  htmlFor: string;
}) {
  return (
    <div className="float-field block">
      {children}
      <label htmlFor={htmlFor}>{label}</label>
      {error ? (
        <span className="mt-1 block text-sm text-danger" role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

export const inputClass = cn(
  "min-h-12 w-full rounded-xl border border-line bg-cream-50 px-3 text-base text-text-900 outline-none",
);
