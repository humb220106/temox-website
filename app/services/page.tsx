import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ServiceCard from "@/components/ServiceCard";
import CtaBanner from "@/components/CtaBanner";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Electrical installation, solar & inverters, ELV & security systems, hotel automation, fabrication, logistics and real estate services from Temox Services Limited.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Seven service divisions, coordinated as one team"
        description="From the wiring inside a wall to the property it sits in, Temox covers the technical systems a building and the business inside it depend on."
      />

      <section className="py-16 md:py-24">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.slug} service={service} />
            ))}
          </div>
        </Container>
      </section>

      <CtaBanner
        title="Not sure which service you need?"
        description="Describe the project and we'll point you to the right division — or divisions — before you commit to anything."
      />
    </>
  );
}
