"use client";

import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import SectionReveal from "./ui/SectionReveal";
import ServiceCard from "./ServiceCard";
import { services } from "@/lib/data/services";

export default function ServicesOverview() {
  return (
    <section className="relative py-24 md:py-32">
      <Container>
        <SectionHeading
          label="Services"
          title="Everything you need to grow online."
          description="From design to development to marketing — we handle the full stack so you can focus on running your business."
        />
        <div className="grid gap-6 sm:grid-cols-2">
          {services.map((service, i) => (
            <SectionReveal key={service.slug} delay={i * 0.07}>
              <ServiceCard service={service} />
            </SectionReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
