import type { Metadata } from "next";
import Container from "@/components/Container";
import PageHero from "@/components/PageHero";
import ProjectFilter from "@/components/ProjectFilter";
import CtaBanner from "@/components/CtaBanner";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Completed electrical, solar, ELV & security, hotel automation, fabrication, logistics and real estate projects delivered by Temox Services Limited across Abuja.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        title="Work delivered across Abuja"
        description="A sample of completed projects by division. Filter by category to see relevant work for your project."
      />

      <section className="py-16 md:py-24">
        <Container>
          <ProjectFilter />
        </Container>
      </section>

      <CtaBanner
        title="Have a project in mind?"
        description="Share a few details and we'll let you know how we'd approach it."
      />
    </>
  );
}
