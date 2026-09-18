import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import SectionHeading from "@/components/SectionHeading";
import ServiceCard from "@/components/ServiceCard";
import StatStrip from "@/components/StatStrip";
import ProjectCard from "@/components/ProjectCard";
import TestimonialCard from "@/components/TestimonialCard";
import CtaBanner from "@/components/CtaBanner";
import FieldFrame from "@/components/FieldFrame";
import { ElectricalIcon } from "@/components/Icons";
import { services } from "@/data/services";
import { projects } from "@/data/projects";
import { testimonials } from "@/data/testimonials";
import { trustStats } from "@/data/site";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy bp-grid">
        <Container className="relative grid gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <span className="block h-[3px] w-12 bg-cyan" />
            <h1 className="mt-5 font-display text-[2.3rem] font-semibold leading-[1.12] text-white md:text-5xl">
              One engineering team for every system your building depends on.
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-white/70 md:text-base">
              Temox Services Limited designs and installs electrical, solar,
              security, automation and fabrication systems for homes,
              hotels and industrial sites across Abuja — plus the logistics
              and real estate services that keep a project moving.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/contact" variant="primary">
                Get a Free Consultation
              </Button>
              <Button href="/services" variant="secondary">
                Explore Our Services
              </Button>
            </div>
          </div>

          <FieldFrame
            tone="dark"
            label="Field photography — Temox technicians on an active installation site"
            icon={<ElectricalIcon className="h-8 w-8" />}
            aspect="aspect-[4/3]"
          />
        </Container>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            title="Seven divisions, one point of accountability"
            support="Each division is staffed and equipped to run on its own, and coordinates directly with the others when a project needs more than one."
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE TEMOX */}
      <section className="border-y border-line bg-paper-dim py-16 md:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
            <SectionHeading
              title="Why site teams and property owners work with Temox"
              support="Documentation, licensed technicians and a single point of contact — the things that actually reduce risk on a technical project."
            />
          </div>
          <div className="mt-10">
            <StatStrip stats={trustStats} />
          </div>
        </Container>
      </section>

      {/* ABOUT SNIPPET */}
      <section className="py-16 md:py-24">
        <Container className="grid gap-12 md:grid-cols-2 md:items-center">
          <FieldFrame
            label="Field photography — Temox office & site operations, Abuja"
            aspect="aspect-[4/3]"
            className="order-last md:order-first"
          />
          <div>
            <span className="block h-[3px] w-12 bg-cyan" />
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-navy md:text-4xl">
              A CAC-registered team built to carry a project from design to handover
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">
              Temox Services Limited was built around a simple problem: most
              technical projects in Abuja pass through several disconnected
              contractors before completion. We brought electrical, solar,
              ELV, fabrication, logistics and real estate expertise under one
              company so clients deal with one accountable team, not five.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-block text-sm font-semibold text-cyan-deep hover:text-navy"
            >
              Learn more about us →
            </Link>
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="border-t border-line bg-paper-dim py-16 md:py-24">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              title="Recent work across Abuja"
              support="A sample of completed installations and projects across our service divisions."
            />
            <Link
              href="/projects"
              className="whitespace-nowrap text-sm font-semibold text-cyan-deep hover:text-navy"
            >
              View all projects →
            </Link>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Container>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 md:py-24">
        <Container>
          <SectionHeading
            title="What clients say after the job is done"
            align="center"
          />
          <div className="mx-auto mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t) => (
              <TestimonialCard key={t.role + t.context} testimonial={t} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
