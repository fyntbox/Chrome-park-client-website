"use client";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import {
  Dna,
  ShieldCheck,
  FlaskConical,
  Atom,
  Microscope,
  LineChart,
  Download,
  Eye,
  CheckCircle2,
  Settings,
  Handshake,
  Lightbulb,
} from "lucide-react";

const domains = [
  {
    title: "Molecular Biology",
    icon: Dna,
    description:
      "Advanced molecular diagnostics, quantitative gene amplification, SNP genotyping, and metagenomic sequencing workflows.",
    topics: [
      "PCR and Real-Time PCR (qPCR)",
      "Reverse Transcription PCR (RT-PCR)",
      "SNP Analysis and Genotyping",
      "DNA Sequencing",
      "Metagenome sequencing & SNP",
    ],
  },
  {
    title: "Immunology",
    icon: ShieldCheck,
    description:
      "High-precision antibody testing, western blotting, biomarker quantifications, and custom immunoassay research studies.",
    topics: [
      "ELISA",
      "Western Blot",
      "Immunoassays and Related Studies",
    ],
  },
  {
    title: "Chemical & Compound Analysis",
    icon: FlaskConical,
    description:
      "Comprehensive chromatographic separations, mass spectrometry, spectral screening, and elemental material profiling.",
    topics: [
      "Phytochemical Analysis",
      "Pharmacological Compound Analysis",
      "HPLC",
      "HPTLC",
      "GC-MS",
      "LC-MS",
      "FTIR, SEM, TEM, EDX",
      "XRD, DLS and Zeta Potential",
    ],
  },
  {
    title: "Nanotechnology",
    icon: Atom,
    description:
      "Nanomaterial formulation via chemical and green synthesis routes, alongside nanoscale morphology and zeta potential characterization.",
    topics: [
      "Nanoparticles synthesis: Chemical / Wet-Chemical Routes",
      "Nanoparticles synthesis: Green / Biological Synthesis",
      "Characterization: FTIR, SEM, TEM, EDX, DLX, Zeta potential and XRD",
    ],
  },
  {
    title: "In Vitro Study",
    icon: Microscope,
    description:
      "Rigorous therapeutic efficacy screening, antioxidant evaluation, anti-inflammatory profiling, and nanotoxicity assessment.",
    topics: [
      "Anticancer",
      "Antioxidant",
      "Antimicrobial",
      "Anti-inflammatory",
      "Antidiabetic",
      "Neuroprotective",
      "Wound healing",
      "Nanotoxicity",
    ],
  },
  {
    title: "In Vitro Cell Line Analysis",
    icon: LineChart,
    description:
      "Standardized cell proliferation, viability testing, dual staining assays, and apoptosis fragmentation analysis on cell lines.",
    topics: [
      "MTT Assay",
      "Resazurin (Alamar Blue) Assay",
      "Trypan Blue Exclusion Assay",
      "Acridine Orange/Ethidium Bromide (AO/EtBr) Staining",
      "DNA Fragmentation Assay",
      "DAPI Staining",
    ],
  },
];

const pillars = [
  {
    title: "Expert Support",
    icon: Microscope,
    desc: "Hands-on guidance from senior doctoral researchers.",
  },
  {
    title: "State-of-the-Art Facilities",
    icon: Settings,
    desc: "Equipped with HPLC, PCR, and analytical instrumentation.",
  },
  {
    title: "Reliable & Accurate Results",
    icon: Handshake,
    desc: "Strict adherence to scientific standards and validation protocols.",
  },
  {
    title: "Customized Solutions",
    icon: Lightbulb,
    desc: "Tailored project frameworks for academic and industrial goals.",
  },
];

export default function ResearchPage() {
  return (
    <div className="space-y-20">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-6">
          <FadeUp>
            <span className="text-xs font-bold uppercase tracking-wider text-accent bg-accent/10 px-3 py-1 rounded-full inline-block">
              Analytical & Molecular Biology Services / Training
            </span>
          </FadeUp>
          <FadeUp delay={0.05}>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text">
              Research & Analytical Solutions
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Advanced Analytical Solutions for Research, Diagnostics and Drug Discovery. From Analysis to Innovation.
            </p>
          </FadeUp>
          <FadeUp delay={0.15}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                href="/chromopark-research-services.jpg"
                target="_blank"
                rel="noopener noreferrer"
                variant="secondary"
                sweep
                icon={<Eye className="w-4 h-4" />}
              >
                Open Flyer in New Tab
              </Button>
              <Button
                href="/chromopark-research-services.jpg"
                download="Chromopark-Research-Services.jpg"
                variant="outline"
                icon={<Download className="w-4 h-4" />}
              >
                Download Flyer
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Domains Individual Columns Grid */}
      <section>
        <Container>
          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {domains.map((dom, index) => {
              const Icon = dom.icon;
              return (
                <StaggerItem key={index}>
                  <Card
                    hoverable
                    className="h-full bg-white border border-border-custom p-6 sm:p-8 flex flex-col justify-between hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="space-y-5 text-left">
                      {/* Card Header: Icon & Count */}
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-lg bg-accent/15 text-accent flex items-center justify-center shrink-0">
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className="text-[11px] font-semibold text-slate-500 font-mono uppercase tracking-wider bg-slate-100/80 border border-slate-200/80 px-2.5 py-1 rounded">
                          {dom.topics.length} Services
                        </span>
                      </div>

                      {/* Title & Description */}
                      <div className="space-y-2">
                        <h2 className="text-xl font-bold text-primary-text">
                          {dom.title}
                        </h2>
                        <p className="text-xs text-secondary-text leading-relaxed">
                          {dom.description}
                        </p>
                      </div>

                      {/* Topics List */}
                      <div className="pt-4 border-t border-border-custom/60">
                        <h3 className="text-[11px] font-bold text-primary uppercase tracking-wider mb-3">
                          Capabilities & Workflows:
                        </h3>
                        <ul className="space-y-2.5 text-xs text-secondary-text">
                          {dom.topics.map((topic, i) => (
                            <li key={i} className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                              <span className="leading-snug">{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Pillars / Trust Badges */}
      <section className="bg-light-bg/40 border-y border-border-custom/50 py-16">
        <Container>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {pillars.map((item, idx) => {
              const PIcon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-white border border-border-custom rounded-lg flex items-start gap-4 shadow-sm"
                >
                  <div className="w-11 h-11 rounded-md bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <PIcon className="w-5.5 h-5.5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-primary-text">
                      {item.title}
                    </h4>
                    <p className="text-xs text-secondary-text leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Bottom Download CTA Box */}
      <section className="pb-24">
        <Container>
          <FadeUp delay={0.1}>
            <div className="rounded-xl bg-gradient-to-r from-[#061d2d] to-[#0b3c5d] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs uppercase tracking-widest text-accent font-semibold block">
                  Chromopark for Life Science Project
                </span>
                <h3 className="text-xl md:text-2xl font-bold">
                  Download Complete Services & Capabilities Flyer
                </h3>
                <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                  Get the official overview of our analytical solutions, molecular biology services, and cell line testing workflows.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <Button
                  href="/chromopark-research-services.jpg"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="secondary"
                  sweep
                  size="lg"
                  icon={<Eye className="w-5 h-5" />}
                >
                  Open Flyer in New Tab
                </Button>
                <Button
                  href="/chromopark-research-services.jpg"
                  download="Chromopark-Research-Services.jpg"
                  variant="outline"
                  size="lg"
                  className="bg-white/10 text-white border-white/20 hover:bg-white/20 hover:text-white"
                  icon={<Download className="w-5 h-5" />}
                >
                  Download Flyer
                </Button>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>
    </div>
  );
}
