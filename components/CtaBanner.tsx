import Container from "./Container";
import Button from "./Button";

export default function CtaBanner({
  title = "Ready to start your project?",
  description = "Tell us what you're working on and we'll get back to you with next steps within one business day.",
  primaryLabel = "Get a Free Consultation",
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref,
}: {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="bg-navy-deep bp-grid">
      <Container className="flex flex-col items-start justify-between gap-6 py-14 md:flex-row md:items-center">
        <div className="max-w-xl">
          <h2 className="font-display text-2xl font-semibold text-white md:text-3xl">
            {title}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/65">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button href={primaryHref} variant="primary">
            {primaryLabel}
          </Button>
          {secondaryLabel && secondaryHref ? (
            <Button href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </Button>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
