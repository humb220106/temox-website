export default function StatStrip({
  stats,
  tone = "light",
}: {
  stats: { value: string; label: string }[];
  tone?: "light" | "dark";
}) {
  const border = tone === "dark" ? "divide-white/15 border-white/15" : "divide-line border-line";
  const valueColor = tone === "dark" ? "text-white" : "text-navy";
  const labelColor = tone === "dark" ? "text-white/60" : "text-ink-soft";

  return (
    <div className={`grid grid-cols-2 divide-x divide-y border md:grid-cols-4 md:divide-y-0 ${border}`}>
      {stats.map((stat) => (
        <div key={stat.label} className="px-5 py-6">
          <p className={`font-display text-3xl font-semibold ${valueColor}`}>{stat.value}</p>
          <p className={`mt-1 text-[13px] leading-snug ${labelColor}`}>{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
