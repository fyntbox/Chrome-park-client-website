"use client";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Stagger, { StaggerItem } from "../animations/Stagger";
import { Microscope, FlaskConical, Brain, Dna, ArrowRight } from "lucide-react";
import Link from "next/link";

const domains = [
  {
    title: "Microbiology",
    description: "Investigation of microscopic organisms, pathogens, microbial cultures, and environmental microbiology.",
    icon: Microscope,
    color: "text-blue-500 bg-blue-500/10",
  },
  {
    title: "Biotechnology",
    description: "Applied cellular and biomolecular processes to develop products and therapies in medicine and agriculture.",
    icon: Dna,
    color: "text-[#1FA67A] bg-[#1FA67A]/10",
  },
  {
    title: "Biochemistry",
    description: "Exploration of chemical structures and molecular reactions occurring inside living organisms.",
    icon: FlaskConical,
    color: "text-purple-500 bg-purple-500/10",
  },
  {
    title: "Life Sciences",
    description: "Integrated studies of ecology, genetics, physiology, and herbal formulation research.",
    icon: Brain,
    color: "text-amber-500 bg-amber-500/10",
  },
];

export default function ResearchDomains() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Fields of Study"
          title="Specialized Research Domains"
          description="Explore our core academic departments where we provide research project support, equipment access, and technical advisory."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {domains.map((domain, index) => {
            const Icon = domain.icon;
            return (
              <StaggerItem key={index}>
                <Card className="h-full flex flex-col justify-between group">
                  <div className="space-y-4">
                    {/* Icon Container */}
                    <div className={`w-12 h-12 rounded-md flex items-center justify-center ${domain.color}`}>
                      <Icon className="w-6 h-6 transition-transform duration-300 group-hover:scale-110" />
                    </div>

                    <h3 className="text-xl font-bold text-primary-text">{domain.title}</h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {domain.description}
                    </p>
                  </div>

                  <div className="pt-6">
                    <Link
                      href="/research"
                      className="inline-flex items-center text-xs font-bold text-accent uppercase tracking-wider group-hover:text-primary transition-colors duration-200"
                    >
                      Explore Focus Areas
                      <ArrowRight className="w-3.5 h-3.5 ml-1 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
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
