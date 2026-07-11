"use client";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Stagger, { StaggerItem } from "../animations/Stagger";
import { Microscope, Award, FileText, Briefcase } from "lucide-react";

const reasons = [
  {
    title: "Advanced Lab Infrastructure",
    description: "Access high-end equipment including spectrophotometers, PCR thermocyclers, laminars, and compound microscope facilities.",
    icon: Microscope,
  },
  {
    title: "Research Paper Mentoring",
    description: "Step-by-step guidance on thesis construction, literature review synthesis, and validation data formatting.",
    icon: FileText,
  },
  {
    title: "Indexed Publications",
    description: "Support for formatting, manuscript review loops, and index matching for leading international journals (SCOPUS, UGC Care).",
    icon: Award,
  },
  {
    title: "Industry Aligned Internships",
    description: "Hands-on, curriculum-synced training modules engineered to bridge the gap between academic theory and laboratory careers.",
    icon: Briefcase,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-20 md:py-28 bg-light-bg/50">
      <Container>
        <SectionHeading
          eyebrow="Our Edge"
          title="Why Choose Chromopark?"
          description="We provide comprehensive resources, facilities, and mentorship designed to deliver elite-level academic and professional results."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <StaggerItem key={index}>
                <Card className="flex flex-col sm:flex-row gap-5 p-8 h-full bg-white border-border-custom hover:border-accent/40 hover:-translate-y-1">
                  <div className="w-12 h-12 rounded-md bg-primary text-white flex items-center justify-center shrink-0 shadow-md shadow-primary/10">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2 text-left">
                    <h3 className="text-xl font-bold text-primary-text">{reason.title}</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </Card>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
