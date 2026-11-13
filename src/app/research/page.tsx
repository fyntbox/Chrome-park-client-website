"use client";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import {
  Microscope,
  Dna,
  FlaskConical,
  Leaf,
  Sprout,
  Globe,
  Download,
  CheckCircle2,
} from "lucide-react";

const domains = [
  {
    title: "Microbiology",
    icon: Microscope,
    description:
      "Comprehensive microbiological investigations covering pathogen identification, culture optimization, antimicrobial surveillance, and toxin characterization.",
    topics: [
      "Isolation and identification of microbes from various sources",
      "Antimicrobial Resistance (AMR) Surveillance",
      "Culture Media preparation and Optimization",
      "Pathogen Prevalence & Profiling",
      "Diagnostic Method Comparison",
      "Bacterial toxin characterization from various sources",
      "Fungal morphology and pathology studies",
    ],
  },
  {
    title: "Molecular Biology",
    icon: Dna,
    description:
      "Advanced molecular genetics, gene amplification, expression profiling, 16S sequencing, and phylogenetic analysis.",
    topics: [
      "Genomic DNA isolation from bacteria, plants and animal cells",
      "RNA isolation and gene expression studies",
      "PCR-based gene amplification",
      "Detection of SNP markers, gene expression",
      "16S rRNA gene sequencing-based bacterial identification",
      "Molecular detection of antibiotic resistance genes",
      "Detection of virulence-associated genes",
      "Molecular characterization of microorganisms",
      "Agarose gel electrophoresis",
      "Comparative analysis of gene sequences",
      "Phylogenetic tree construction",
    ],
  },
  {
    title: "Biochemistry",
    icon: FlaskConical,
    description:
      "Biomolecular analysis, enzyme kinetics, metabolic chemistry, oxidative stress, and biochemical toxicology.",
    topics: [
      "Carbohydrate Biochemistry",
      "Protein Biochemistry",
      "Enzymology",
      "Lipid Biochemistry",
      "Antioxidant and Oxidative Stress Studies",
      "Phytochemical and Plant Biochemistry",
      "Clinical Biochemistry",
      "Biochemical Toxicology",
      "Analytical Biochemistry",
    ],
  },
  {
    title: "Herbal Research",
    icon: Leaf,
    description:
      "Secondary metabolite extractions, antioxidant evaluations, therapeutic formulations, and green nanoparticle synthesis.",
    topics: [
      "Soxhlet extraction of secondary metabolites",
      "Qualitative phytochemical screenings (tannins, flavonoids)",
      "In-vitro antioxidant evaluations (DPPH, FRAP assays)",
      "Synergistic anti-inflammatory herbal formulation trials",
      "Nutraceutical product compounding and formulation",
      "Alternative therapeutic formulation bio-evaluations",
      "Cosmetic herbal raw ingredient testing",
      "Synthesis of nanoparticles with herbal extracts",
    ],
  },
  {
    title: "Food & Agricultural Microbiology",
    icon: Sprout,
    description:
      "Applied microbiology focused on agricultural productivity, plant-microbe interactions, and food pathogen control.",
    topics: [
      "Food Safety & Contamination",
      "Antimicrobial Plant Extracts",
      "Enzyme Production",
      "Plant-Microbiome Interactions",
    ],
  },
  {
    title: "Environmental & Applied Microbiology",
    icon: Globe,
    description:
      "Environmental remediation, water quality indicators, aquatic assessments, and soil biodiversity surveys.",
    topics: [
      "Bioremediation",
      "Water Quality Assessment",
      "Soil Biodiversity",
    ],
  },
];

export default function ResearchPage() {
  return (
    <div className="space-y-20">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-6">
          <FadeUp>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text">
              Research Domains
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Explore our core focus areas in the fields of microbiology, molecular biology, biochemistry, herbal research, food & agricultural microbiology, and environmental sciences.
            </p>
          </FadeUp>
          <FadeUp delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <Button
                href="/chromopark-research-domains.pdf"
                download="Chromopark-Research-Domains.pdf"
                variant="secondary"
                sweep
                icon={<Download className="w-4 h-4" />}
              >
                Download Research Curriculum (PDF)
              </Button>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Domains Individual Columns Grid */}
      <section className="pb-24">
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
                          {dom.topics.length} Areas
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
                          Research & Training Modules:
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

          {/* Bottom Download CTA Box */}
          <FadeUp delay={0.2} className="mt-16">
            <div className="rounded-xl bg-gradient-to-r from-[#061d2d] to-[#0b3c5d] p-8 md:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-bold">
                  Download Complete Research Domains & Curriculum
                </h3>
                <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
                  Get the complete official syllabus of research techniques, analytical methodologies, and project modules in PDF format.
                </p>
              </div>
              <div className="shrink-0">
                <Button
                  href="/chromopark-research-domains.pdf"
                  download="Chromopark-Research-Domains.pdf"
                  variant="secondary"
                  sweep
                  size="lg"
                  icon={<Download className="w-5 h-5" />}
                >
                  Download PDF
                </Button>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>
    </div>
  );
}
