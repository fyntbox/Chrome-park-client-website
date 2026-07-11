"use client";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";
import Stagger, { StaggerItem } from "../animations/Stagger";
import { GraduationCap, Code, Shield, BookOpen, Clock, Calendar } from "lucide-react";

const programs = [
  {
    title: "Scientific Internship",
    description: "Hands-on laboratory training program in microbiology, biotech, and molecular biology workflows.",
    icon: GraduationCap,
    duration: "15 - 30 Days",
    eligibility: "B.Sc / M.Sc / B.Tech / M.Tech",
    href: "/programs",
  },
  {
    title: "Research Projects",
    description: "Coaching and execution support for academic theses, dissertations, and research papers.",
    icon: BookOpen,
    duration: "3 - 6 Months",
    eligibility: "Undergrad / Postgraduate",
    href: "/programs",
  },
  {
    title: "Technical Training",
    description: "Focused instrument operating courses including HPLC, PCR, and chromatography techniques.",
    icon: Shield,
    duration: "7 - 15 Days",
    eligibility: "Students & Professionals",
    href: "/programs",
  },
  {
    title: "Skill Workshops",
    description: "Weekend seminars and laboratory demonstration courses covering recent trends in life sciences.",
    icon: Code,
    duration: "1 - 3 Days",
    eligibility: "Open to All",
    href: "/programs",
  },
];

export default function FeaturedPrograms() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Academic Offerings"
          title="Featured Programs"
          description="Browse our specialized courses designed to impart core analytical competencies and laboratory experience."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {programs.map((program, index) => {
            const Icon = program.icon;
            return (
              <StaggerItem key={index}>
                <Card className="h-full flex flex-col justify-between p-6 hover:shadow-xl group">
                  <div className="space-y-4">
                    {/* Header: Icon & Title */}
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-md bg-accent/15 text-accent flex items-center justify-center">
                        <Icon className="w-5.5 h-5.5" />
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-primary-text group-hover:text-primary transition-colors duration-300">
                      {program.title}
                    </h3>
                    <p className="text-xs text-secondary-text leading-relaxed">
                      {program.description}
                    </p>

                    {/* Metadata details */}
                    <div className="pt-4 border-t border-border-custom/50 space-y-2 text-xs text-secondary-text">
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-accent" />
                        <span>Duration: {program.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-primary" />
                        <span>Eligible: {program.eligibility}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6">
                    <Button href={program.href} variant="outline" size="sm" className="w-full text-xs font-semibold uppercase tracking-wider">
                      Program Details
                    </Button>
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
