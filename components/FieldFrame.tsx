import type { ReactNode } from "react";

/**
 * FieldFrame stands in for project/field photography throughout the site.
 * It's styled as a technical "spec plate" — corner registration ticks over
 * a fine blueprint grid — so it reads as intentional rather than a broken
 * image. Swap the content of each usage for real project photography.
 */
export default function FieldFrame({
  label,
  tone = "light",
  aspect = "aspect-[4/3]",
  icon,
  className = "",
}: {
  label: string;
  tone?: "light" | "dark";
  aspect?: string;
  icon?: ReactNode;
  className?: string;
}) {
  const surface =
    tone === "dark"
      ? "bg-navy-deep text-white/70 bp-grid"
      : "bg-paper-dim text-navy/50 bp-grid-light";

  return (
    <div
      className={`relative w-full ${aspect} ${surface} ${className}`}
      role="img"
      aria-label={label}
    >
      <CornerTicks tone={tone} />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-center">
        {icon ? <div className="opacity-70">{icon}</div> : null}
        <p className="max-w-[22ch] text-xs font-medium uppercase tracking-[0.08em] opacity-70">
          {label}
        </p>
      </div>
    </div>
  );
}

function CornerTicks({ tone }: { tone: "light" | "dark" }) {
  const color = tone === "dark" ? "border-white/35" : "border-navy/25";
  const size = "h-4 w-4";
  return (
    <>
      <span className={`absolute left-2 top-2 ${size} border-l ${color} border-t`} />
      <span className={`absolute right-2 top-2 ${size} border-r ${color} border-t`} />
      <span className={`absolute bottom-2 left-2 ${size} border-b ${color} border-l`} />
      <span className={`absolute bottom-2 right-2 ${size} border-b ${color} border-r`} />
    </>
  );
}
