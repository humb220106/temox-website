import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Temox Services Limited in Dakwo District, Abuja — call, email, or send a project enquiry.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Tell us about your project"
        description="Whether it's a single service or a multi-division project, send us the details and we'll follow up with next steps."
      />

      <section className="py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />

          <div className="space-y-6">
            <div className="border border-line bg-white p-6">
              <h3 className="font-display text-base font-semibold text-navy">
                Contact details
              </h3>
              <ul className="mt-4 space-y-4 text-sm text-ink-soft">
                <li className="flex items-start gap-3">
                  <PinIcon className="mt-0.5 h-5 w-5 shrink-0 text-cyan-deep" />
                  <span>{site.address}</span>
                </li>
                <li className="flex items-center gap-3">
                  <PhoneIcon className="h-5 w-5 shrink-0 text-cyan-deep" />
                  <a href={site.phoneHref} className="hover:text-navy">
                    {site.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3">
                  <MailIcon className="h-5 w-5 shrink-0 text-cyan-deep" />
                  <a href={`mailto:${site.email}`} className="hover:text-navy">
                    {site.email}
                  </a>
                </li>
              </ul>

              <div className="mt-5 flex gap-4 border-t border-line pt-5">
                {site.social.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    className="text-[13px] font-medium text-ink-soft hover:text-cyan-deep"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="overflow-hidden border border-line">
              <iframe
                title="Temox Services Limited — Dakwo District, Abuja"
                src={site.mapEmbedSrc}
                className="h-[280px] w-full grayscale-[15%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
