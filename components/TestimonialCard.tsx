import type { Testimonial } from "@/data/testimonials";

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex h-full flex-col justify-between border border-line bg-white p-6">
      <blockquote className="text-[15px] leading-relaxed text-ink">
        “{testimonial.quote}”
      </blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <p className="text-sm font-semibold text-navy">{testimonial.role}</p>
        <p className="text-[13px] text-ink-soft">{testimonial.context}</p>
      </figcaption>
    </figure>
  );
}
