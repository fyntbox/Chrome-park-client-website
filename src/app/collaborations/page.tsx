"use client";

import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import {
  Microscope,
  Sliders,
  BookOpen,
  FlaskConical,
  Building2,
  MapPin,
  ArrowRight,
  Handshake,
  CheckCircle2,
  FileText,
  Award,
  Users,
} from "lucide-react";

const pillars = [
  {
    title: "Scientific Consultancy",
    icon: Microscope,
    desc: "Expert advisory on experimental research design, trial protocols, microbial assay standardization, and industrial biotechnology solutions.",
    features: [
      "Experimental design & protocol development",
      "Microbiological & biochemical validation",
      "Process optimization & troubleshooting",
    ],
  },
  {
    title: "Technical Assistance",
    icon: Sliders,
    desc: "Hands-on operational support for high-precision analytical instrumentation including HPLC, spectrophotometry, and molecular PCR setups.",
    features: [
      "Instrument operation & calibration support",
      "Chromatographic & spectral data interpretation",
      "Analytical method development & validation",
    ],
  },
  {
    title: "Research Guidance",
    icon: BookOpen,
    desc: "Mentoring undergraduate, postgraduate, and Ph.D. scholars in dissertation structuring, thesis formatting, and publication pipelines.",
    features: [
      "Dissertation & doctoral thesis structuring",
      "Indexed journal manuscript drafting (SCOPUS)",
      "Literature review & data presentation coaching",
    ],
  },
  {
    title: "Laboratory Support",
    icon: FlaskConical,
    desc: "Access to state-of-the-art testing infrastructure, certified biosafety cabinets, microbial culture collections, and incubation suites.",
    features: [
      "Bench space & workstation allocation",
      "Culture isolation & microbial preservation",
      "Quality control audits for sample batches",
    ],
  },
];

const associatedOrganizations = [
  {
    name: "Roral Bioresearch",
    city: "Chennai",
    state: "TN, India",
    type: "Biotechnology & Contract Research",
    desc: "Collaborative research on biological screening, active compound characterization, and quality testing.",
  },
  {
    name: "Quantee Data Tech Pvt. Ltd.",
    city: "Chennai",
    state: "TN, India",
    type: "Data Analytics & Computational Tech",
    desc: "Partnership in computational life sciences, bioinformatics pipelines, and high-throughput data processing.",
  },
  {
    name: "Citrus Agro Vet",
    city: "Namakkal",
    state: "TN, India",
    type: "Agro-Biotech & Veterinary Sciences",
    desc: "Technical consultancy and microbial formulation testing for agricultural yields and animal health products.",
  },
  {
    name: "Ayngaran Agency",
    city: "Namakkal",
    state: "TN, India",
    type: "Scientific Equipment & Distribution",
    desc: "Support with laboratory supplies, advanced diagnostic kits, and technical instrumentation distribution.",
  },
  {
    name: "Jai Scientific",
    city: "Coimbatore",
    state: "TN, India",
    type: "Laboratory Reagents & Apparatus",
    desc: "Strategic supply and testing partnership for analytical grade chemicals, consumables, and laboratory glassware.",
  },
  {
    name: "JAS Scientific",
    city: "Coimbatore",
    state: "TN, India",
    type: "Analytical Instruments & Chemicals",
    desc: "Collaboration in instrument sourcing, precision testing tools, and calibration standards for research workflows.",
  },
  {
    name: "ABS Geno-informatics",
    city: "Chennai",
    state: "TN, India",
    type: "Genomics & Bio-informatics",
    desc: "Joint workflow facilitation for DNA sequencing, phylogenetic tree construction, and genomic SNP matching.",
  },
];

const collaborationModels = [
  {
    title: "Academic MOUs",
    icon: Award,
    desc: "Formal institutional partnerships with colleges and universities to provide curriculum-synced student project coaching, internships, and faculty research access.",
  },
  {
    title: "Industrial Testing & R&D",
    icon: Handshake,
    desc: "Customized technical contracts with commercial biotechnology, herbal nutraceutical, and agro-vet enterprises for product efficacy testing.",
  },
  {
    title: "Joint Publications",
    icon: FileText,
    desc: "Co-authored scientific investigations published in recognized peer-reviewed national and international journals (SCOPUS, UGC Care).",
  },
  {
    title: "Faculty & Scholar FDPs",
    icon: Users,
    desc: "Hands-on Faculty Development Programs (FDPs) and skill workshops conducted on HPLC operation, PCR protocols, and microbiology methods.",
  },
];

// Marquee duplicate
const marqueeLogos = [
  ...associatedOrganizations,
  ...associatedOrganizations,
];

export default function CollaborationsPage() {
  return (
    <div className="space-y-24">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-6">
          <FadeUp>
            <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full inline-block">
              Institutional & Industrial Partnerships
            </span>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text leading-tight max-w-4xl mx-auto">
              Consultancy & Industry Collaborations
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-3xl mx-auto leading-relaxed">
              Providing scientific consultancy, technical assistance, research guidance and laboratory support to academic institutions, research organisations, and industrial partners.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button href="/contact" variant="secondary" sweep icon={<ArrowRight className="w-4 h-4" />}>
                Initiate Collaboration
              </Button>
              <Button href="/research" variant="outline">
                Explore Research Capabilities
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Marquee Ticker */}
      <section className="border-y border-border-custom/50 bg-white py-6 overflow-hidden">
        <Container clean>
          <div className="relative w-full flex overflow-x-hidden">
            <div className="flex gap-12 sm:gap-16 animate-infinite-scroll whitespace-nowrap">
              {marqueeLogos.map((org, index) => (
                <div
                  key={index}
                  className="inline-flex items-center text-slate-500 hover:text-primary transition-colors duration-300 text-sm font-semibold tracking-wide font-mono select-none"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-accent mr-3 shrink-0" />
                  <span>{org.name}, {org.city}, {org.state}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Core Pillars: What We Provide */}
      <section>
        <Container>
          <SectionHeading
            eyebrow="Our Scope"
            title="Comprehensive Consultancy & Support"
            description="Our interdisciplinary laboratory setup enables seamless integration with academic departments and industrial R&D units."
          />

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {pillars.map((item, index) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={index}>
                  <Card className="h-full bg-white border border-border-custom p-6 sm:p-7 flex flex-col justify-between hover:border-accent/40 hover:shadow-lg transition-all duration-300">
                    <div className="space-y-4 text-left">
                      <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-primary-text">
                        {item.title}
                      </h3>
                      <p className="text-xs text-secondary-text leading-relaxed">
                        {item.desc}
                      </p>
                      <ul className="space-y-2 pt-2 border-t border-border-custom/50 text-xs text-secondary-text">
                        {item.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-accent shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Associated Organizations Grid */}
      <section className="bg-light-bg/40 border-y border-border-custom/50 py-20">
        <Container>
          <SectionHeading
            eyebrow="Strategic Network"
            title="Associated Organizations"
            description="Leading biotechnology, agricultural, diagnostics, and scientific supply associates partnering with Chromopark Research Centre."
          />

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {associatedOrganizations.map((org, index) => (
              <StaggerItem key={index}>
                <Card
                  hoverable
                  className="h-full bg-white border border-border-custom p-6 sm:p-7 flex flex-col justify-between text-left space-y-4 hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="w-10 h-10 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <Badge variant="primary" className="text-[10px] px-2 py-0.5">
                        {org.type}
                      </Badge>
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-primary-text">
                        {org.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-accent font-medium mt-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{org.city}, {org.state}</span>
                      </div>
                    </div>

                    <p className="text-xs text-secondary-text leading-relaxed pt-1">
                      {org.desc}
                    </p>
                  </div>

                  <div className="pt-3 flex items-center justify-between text-[11px] font-semibold text-primary">
                    <span>Active Associate</span>
                    <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      {/* Collaboration Models */}
      <section>
        <Container>
          <SectionHeading
            eyebrow="Partnership Frameworks"
            title="How We Collaborate"
            description="Flexible institutional engagement models designed to meet universities, colleges, and commercial enterprise needs."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {collaborationModels.map((model, idx) => {
              const MIcon = model.icon;
              return (
                <div
                  key={idx}
                  className="p-8 bg-white border border-border-custom rounded-lg flex flex-col sm:flex-row gap-5 text-left hover:border-accent/30 transition-all duration-300 shadow-sm"
                >
                  <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                    <MIcon className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-lg font-bold text-primary-text">
                      {model.title}
                    </h3>
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {model.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Bottom CTA Section */}
      <section className="pb-24">
        <Container>
          <FadeUp delay={0.1}>
            <div className="rounded-xl bg-gradient-to-r from-[#061d2d] to-[#0b3c5d] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
              <div className="space-y-3 text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold block">
                  Collaborative Research & Consultancy
                </span>
                <h3 className="text-2xl md:text-3xl font-extrabold">
                  Ready to Partner with Chromopark?
                </h3>
                <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                  Connect with our scientific advisory board to discuss formal institutional MOUs, joint research ventures, or customized laboratory consultancy.
                </p>
              </div>
              <div className="shrink-0 flex flex-wrap gap-4">
                <Button
                  href="/contact"
                  variant="secondary"
                  sweep
                  size="lg"
                  icon={<ArrowRight className="w-5 h-5" />}
                >
                  Contact Collaboration Cell
                </Button>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>
    </div>
  );
}
