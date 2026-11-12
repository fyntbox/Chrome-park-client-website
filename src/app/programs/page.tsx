"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import { CheckCircle2, ArrowRight } from "lucide-react";

const programsData = [
  {
    title: "Scientific Internship",
    description: "Immersive laboratory training designed to teach core protocols and build operational competencies in Life Sciences.",
    features: [
      "Hands-on operating sessions for biosafety cabinets and autoclaves",
      "Bacterial inoculation and serial dilution workflows",
      "Gram staining and biochemical identification tests",
      "Comprehensive laboratory protocol workbook",
      "Authorized internship completion certificate",
    ],
    cta: "Apply for Internship",
  },
  {
    title: "Academic Research Projects",
    description: "Professional coaching, lab bench allocation, and instrument support for graduate and postgraduate dissertations.",
    features: [
      "Individual project guide allocation",
      "Support with thesis structure and literature reviews",
      "DNA extraction, gel electrophoresis, and PCR sequencing access",
      "Validation data interpretation and formatting coaching",
      "Assistance drafting papers for indexed journals",
    ],
    cta: "Register Project",
  },
  {
    title: "Technical Instrument Training",
    description: "Specialized, intensive training on quantitative analytical instruments used in quality control and research units.",
    features: [
      "HPLC column packing and mobile phase preparation",
      "UV-Vis spectrophotometer calibration and sample scans",
      "Troubleshooting instrument issues and analysis runs",
      "Validation curve calculation and reports preparation",
      "Industry-aligned validation certificates",
    ],
    cta: "Book Training",
  },
  {
    title: "Skill Development Workshops",
    description: "Weekend demonstration courses and laboratory sessions addressing recent research trends and molecular protocols.",
    features: [
      "Live PCR amplification and electrophoresis runs",
      "Herbal formulation compounding demonstrations",
      "Expert-led lectures and industrial trends reviews",
      "Printed workshop study materials",
      "Workshop participation certificate",
    ],
    cta: "Register for Workshop",
  },
];

const faqs = [
  {
    title: "What is the eligibility and selection criteria for internships?",
    content: "Our internships are open to undergraduate and postgraduate students of Microbiology, Biotechnology, Biochemistry, and related fields. Candidates are selected on a rolling basis. You can reserve your slot by filling out the inquiry form.",
  },
  {
    title: "Can I choose my own research topic for the academic project?",
    content: "Yes! Students can bring their college-approved topics, and our guides will help adapt them to our laboratory capability. Alternatively, our scientific mentors can propose contemporary, publication-friendly research titles for you.",
  },
  {
    title: "Will I receive hands-on machine operation during training?",
    content: "Absolutely. We emphasize practical skills. Unlike conventional theory classes, every trainee is allocated individual bench space and machine slots to load samples, calibrate runs, and print graphs.",
  },
  {
    title: "Are the certificates issued by Chromopark recognized?",
    content: "Yes. Chromopark is an ISO certified research organization with 18+ years of academic standing. Our certificates and project reports are widely accepted by colleges, universities, and pharmaceutical quality control departments.",
  },
];

export default function ProgramsPage() {
  return (
    <div className="space-y-24">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-4">
          <FadeUp>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text animate-[fade-in-up_0.6s]">
              Research & Training Programs
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Equip yourself with practical laboratory methodologies, get expert thesis coaching, and study advanced analytical instrumentation.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Program Blocks */}
      <section>
        <Container>
          <Stagger className="space-y-12">
            {programsData.map((prog, index) => (
              <StaggerItem key={index}>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center p-8 bg-white border border-border-custom rounded-md ">
                  {/* Left Column: Title & Overview */}
                  <div className="lg:col-span-5 space-y-4 text-left">
                    <h2 className="text-2xl md:text-3xl font-extrabold text-primary-text">
                      {prog.title}
                    </h2>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {prog.description}
                    </p>

                    <div className="pt-6">
                      <Button href="/contact" variant="secondary" sweep icon={<ArrowRight className="w-4 h-4" />}>
                        {prog.cta}
                      </Button>
                    </div>
                  </div>

                  {/* Right Column: Features checklist */}
                  <div className="lg:col-span-7 space-y-4 bg-light-bg/40 p-6 rounded-md border border-border-custom/50 text-left">
                    <h3 className="text-sm font-bold text-primary uppercase tracking-wider mb-2">
                      What is Covered in the Program:
                    </h3>
                    <ul className="space-y-3">
                      {prog.features.map((feat, i) => (
                        <li key={i} className="flex gap-2.5 items-start text-sm text-secondary-text">
                          <CheckCircle2 className="w-4.5 h-4.5 text-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Program FAQs Accordion */}
      <section className="bg-light-bg/40 border-y border-border-custom/40 py-20">
        <Container className="max-w-4xl">
          <SectionHeading
            eyebrow="FAQs"
            title="Programs & Admissions FAQ"
            description="Got questions about program costs, schedules, or certifications? Read common answers below."
          />
          <FadeUp delay={0.1}>
            <Accordion items={faqs} />
          </FadeUp>
        </Container>
      </section>
    </div>
  );
}
