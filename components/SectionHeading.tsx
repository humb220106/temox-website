export default function SectionHeading({
  title,
  support,
  tone = "light",
  align = "left",
}: {
  title: string;
  support?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
}) {
  const isCenter = align === "center";
  return (
    <div className={`max-w-2xl ${isCenter ? "mx-auto text-center" : ""}`}>
      <span
        className={`block h-[3px] w-12 ${isCenter ? "mx-auto" : ""} bg-cyan`}
      />
      <h2
        className={`mt-4 font-display text-3xl font-semibold leading-tight md:text-4xl ${
          tone === "dark" ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {support ? (
        <p
          className={`mt-3 text-[15px] leading-relaxed ${
            tone === "dark" ? "text-white/70" : "text-ink-soft"
          }`}
        >
          {support}
        </p>
      ) : null}
    </div>
  );
}
