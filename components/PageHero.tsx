import type { ReactNode } from "react";
import Container from "./Container";

export default function PageHero({
  eyebrowIcon,
  title,
  description,
  children,
}: {
  eyebrowIcon?: ReactNode;
  title: string;
  description?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-navy bp-grid">
      <Container className="relative py-16 md:py-20">
        <div className="max-w-2xl">
          {eyebrowIcon ? (
            <div className="mb-5 flex h-11 w-11 items-center justify-center border border-white/25 text-cyan">
              {eyebrowIcon}
            </div>
          ) : (
            <span className="block h-[3px] w-12 bg-cyan" />
          )}
          <h1 className="mt-4 font-display text-3xl font-semibold leading-tight text-white md:text-4xl">
            {title}
          </h1>
          {description ? (
            <p className="mt-4 text-[15px] leading-relaxed text-white/70">
              {description}
            </p>
          ) : null}
          {children}
        </div>
      </Container>
    </section>
  );
}
