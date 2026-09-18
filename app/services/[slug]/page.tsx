import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import FieldFrame from "@/components/FieldFrame";
import ProcessSteps from "@/components/ProcessSteps";
import ProjectCard from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import CtaBanner from "@/components/CtaBanner";
import { CheckIcon, serviceIcons } from "@/components/Icons";
import { getServiceBySlug, services } from "@/data/services";
import { getProjectsByCategory } from "@/data/projects";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.name,
    description: service.shortDesc,
  };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const Icon = serviceIcons[service.icon];
  const relatedProjects = getProjectsByCategory(service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrowIcon={<Icon className="h-6 w-6" />}
        title={service.name}
        description={service.heroLine}
      />

      {/* OVERVIEW */}
      <section className="py-16 md:py-20">
        <Container className="grid gap-12 md:grid-cols-2 md:items-start">
          <div className="space-y-4 text-[15px] leading-relaxed text-ink-soft">
            <SectionHeading title="Overview" />
            <div className="mt-5 space-y-4">
              {service.overview.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
          <FieldFrame
            label={`Field photography — ${service.name}`}
            icon={<Icon className="h-7 w-7" />}
            aspect="aspect-[4/3]"
          />
        </Container>
      </section>

      {/* FEATURES */}
      <section className="border-y border-line bg-paper-dim py-16 md:py-20">
        <Container>
          <SectionHeading title="What this covers" />
          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.features.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-cyan/40 text-cyan-deep">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[15px] leading-relaxed text-ink">{feature}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* PROCESS */}
      <section className="py-16 md:py-20">
        <Container>
          <SectionHeading
            title="How we work"
            support="A consistent process for this service, from first site visit to handover."
          />
          <div className="mt-8">
            <ProcessSteps steps={service.process} />
          </div>
        </Container>
      </section>

      {/* WHY CHOOSE */}
      <section className="border-y border-line bg-navy bp-grid py-16 md:py-20">
        <Container>
          <SectionHeading title={`Why choose Temox for ${service.name.toLowerCase()}`} tone="dark" />
          <ul className="mt-8 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.whyChoose.map((reason) => (
              <li key={reason} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-cyan/50 text-cyan">
                  <CheckIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[15px] leading-relaxed text-white/80">{reason}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* RELATED PROJECTS */}
      {relatedProjects.length > 0 ? (
        <section className="py-16 md:py-20">
          <Container>
            <SectionHeading title="Related projects" />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          </Container>
        </section>
      ) : null}

      {/* CONTACT */}
      <section className="border-t border-line bg-paper-dim py-16 md:py-24">
        <Container className="grid gap-10 md:grid-cols-2 md:items-start">
          <div>
            <SectionHeading
              title={`Get a quote for ${service.name.toLowerCase()}`}
              support="Tell us about the site and scope — we'll follow up with next steps."
            />
          </div>
          <ContactForm defaultService={service.slug} compact />
        </Container>
      </section>

      <CtaBanner />
    </>
  );
}
