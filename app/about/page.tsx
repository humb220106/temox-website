import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import FieldFrame from "@/components/FieldFrame";
import StatStrip from "@/components/StatStrip";
import CtaBanner from "@/components/CtaBanner";
import { coreValues, trustStats } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "TEMOX SERVICES LIMITED is a CAC-registered, multi-disciplinary engineering and services company based in Abuja, Nigeria.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="A multi-disciplinary engineering company built for how Abuja actually builds"
        description="Temox Services Limited brings electrical, solar, ELV, fabrication, logistics and real estate expertise together under one accountable team."
      />

      {/* COMPANY STORY */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading title="Our story" />
            <div className="mt-5 space-y-4 text-[15px] leading-relaxed text-ink-soft">
              <p>
                Temox Services Limited was founded to close a gap most
                clients run into on technical projects: the electrician,
                the solar installer, the security contractor and the
                fabricator rarely talk to each other, and the client ends
                up managing the coordination themselves.
              </p>
              <p>
                We built Temox as a single CAC-registered company covering
                electrical installation, solar and inverter systems, ELV
                and security systems, hotel automation, fabrication,
                logistics and real estate services — so a client working
                with us on one system can bring us the next one without
                starting a new vendor relationship from scratch.
              </p>
              <p>
                Today our teams work across residential, commercial,
                hospitality and industrial sites in and around Abuja, with
                every division held to the same standard: work to
                specification, document what was done, and stand behind it
                after handover.
              </p>
            </div>
          </div>
          <FieldFrame label="Field photography — Temox team on site, Abuja" aspect="aspect-[4/3]" />
        </Container>
      </section>

      {/* MISSION & VISION */}
      <section className="border-y border-line bg-paper-dim py-16 md:py-20">
        <Container className="grid gap-6 md:grid-cols-2">
          <div className="border border-line bg-white p-8">
            <h3 className="font-display text-xl font-semibold text-navy">Mission</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              To deliver reliable, well-documented engineering and technical
              services that clients can depend on for serious infrastructure
              work — without needing to coordinate multiple contractors
              themselves.
            </p>
          </div>
          <div className="border border-line bg-white p-8">
            <h3 className="font-display text-xl font-semibold text-navy">Vision</h3>
            <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
              To be the multi-disciplinary engineering partner Nigerian
              businesses and property owners turn to first — known for work
              that holds up long after handover.
            </p>
          </div>
        </Container>
      </section>

      {/* CORE VALUES */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            title="Core values"
            support="The standards every division is held to, regardless of project size."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((value) => (
              <div key={value.title} className="border border-line bg-white p-6">
                <h3 className="font-display text-base font-semibold text-navy">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* CERTIFICATION */}
      <section className="border-t border-line bg-paper-dim py-16 md:py-20">
        <Container>
          <SectionHeading
            title="Registered and built for accountability"
            support="Documentation clients can keep — from company registration to job-level certification."
          />
          <div className="mt-10">
            <StatStrip stats={trustStats} />
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Want to work with a team that's built for the full project?"
        description="Tell us about the site or system you're working on and we'll advise on the right division — or combination of divisions — for the job."
      />
    </>
  );
}
