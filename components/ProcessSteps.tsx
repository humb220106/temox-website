export default function ProcessSteps({
  steps,
}: {
  steps: { title: string; description: string }[];
}) {
  return (
    <ol className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={step.title} className="bg-white p-6">
          <span className="font-display text-sm font-semibold text-cyan-deep">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 font-display text-base font-semibold text-navy">
            {step.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-soft">
            {step.description}
          </p>
        </li>
      ))}
    </ol>
  );
}
