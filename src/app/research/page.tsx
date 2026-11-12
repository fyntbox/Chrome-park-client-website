"use client";

import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import { Microscope, FlaskConical, Dna, Brain, Leaf, ShieldAlert } from "lucide-react";

const domains = [
  {
    title: "Microbiology",
    icon: Microscope,
    description: "Studies addressing pathogenic bacteria, bacterial isolation, environmental cultures, and clinical susceptibility testing.",
    focus: [
      "Pathogenic isolation and identification",
      "Antibiotic susceptibility profiling (disc diffusion, MIC tests)",
      "Bacterial toxin characterization from soil probiotics",
      "Fungal morphology and pathology studies",
    ],
    applications: [
      "Clinical diagnostic assays and antimicrobial profiling",
      "Soil fertility microbial health assessment",
      "Sterilization validation audits for biotech units",
    ],
  },
  {
    title: "Biotechnology",
    icon: Dna,
    description: "Harnessing molecular methods and biological agents to formulate agricultural, therapeutic, and enzyme solutions.",
    focus: [
      "Plant tissue culture and micropropagation protocols",
      "Industrial enzyme screening and optimization",
      "Biosynthetic production of silver/copper nanoparticles",
      "Bioremediation of textile and heavy metal effluents",
    ],
    applications: [
      "Eco-friendly agricultural propagation and pest resistance",
      "Industrial biocatalysis and biological effluent processing",
      "Pharma nanotechnology synergistic drug development",
    ],
  },
  {
    title: "Biochemistry",
    icon: FlaskConical,
    description: "Investigating biological molecules, cellular enzymes, and metabolic chemical pathways.",
    focus: [
      "Quantitative protein estimation (Bradford/Lowry assays)",
      "Enzymatic kinetics assays (amylases, cellulases, proteases)",
      "Thin Layer Chromatography (TLC) of complex mixtures",
      "UV-Vis spectrophotometric profile scans",
    ],
    applications: [
      "Metabolic disorder biomarker screening studies",
      "Quality analysis of commercial protein formulations",
      "Biochemical purity audits for research reagents",
    ],
  },
  {
    title: "Herbal Research",
    icon: Leaf,
    description: "Investigating botanical extracts, traditional medicines, and therapeutic compounds.",
    focus: [
      "Soxhlet extraction of secondary metabolites",
      "Qualitative phytochemical screenings (tannins, flavonoids)",
      "In-vitro antioxidant evaluations (DPPH, FRAP assays)",
      "Synergistic anti-inflammatory herbal formulation trials",
    ],
    applications: [
      "Nutraceutical product compounding and formulation",
      "Alternative therapeutic formulation bio-evaluations",
      "Cosmetic herbal raw ingredient testing",
    ],
  },
  {
    title: "Molecular Biology",
    icon: ShieldAlert,
    description: "Working at the intersection of genomic mapping, amplification protocols, and molecular genetics.",
    focus: [
      "Genomic and plasmid DNA isolation workflows",
      "Polymerase Chain Reaction (PCR) amplification steps",
      "Agarose Gel Electrophoresis template validation",
      "Primer designing and basic genomic sequencing matching",
    ],
    applications: [
      "Genotypic pathogen detection and diagnostics",
      "Genetic authenticity testing for crops and cultivars",
      "Academic molecular workflow demonstrations",
    ],
  },
  {
    title: "Life Sciences Integration",
    icon: Brain,
    description: "Multidisciplinary studies addressing physiology, general genetics, ecology, and plant-animal-environmental interactions.",
    focus: [
      "Environmental impact assessment on micro-biota",
      "Physiological response of crops under stress states",
      "General ecological microbial mapping surveys",
    ],
    applications: [
      "Bio-diversity mapping and environmental conservation",
      "Crop yield improvement advisory under drought conditions",
      "Curriculum training labs setups design",
    ],
  },
];

export default function ResearchPage() {
  return (
    <div className="space-y-24">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-4">
          <FadeUp>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text">
              Research Domains
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Explore our core focus areas in the fields of microbiology, biotechnology, molecular biology, and herbal formulations.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Domains Detailed List */}
      <section className="pb-24">
        <Container>
          <Stagger className="space-y-12">
            {domains.map((dom, index) => {
              const Icon = dom.icon;
              return (
                <StaggerItem key={index}>
                  <Card hoverable={false} className="p-8 md:p-10 border border-border-custom bg-white flex flex-col gap-6 text-left">
                    {/* Header */}
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 rounded-md bg-accent/15 text-accent flex items-center justify-center shrink-0">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h2 className="text-2xl font-bold text-primary-text">{dom.title}</h2>
                    </div>

                    {/* Overview */}
                    <p className="text-sm text-secondary-text leading-relaxed">
                      {dom.description}
                    </p>

                    {/* Grid Focus vs Applications */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border-custom/50">
                      {/* Research Focus */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-primary uppercase tracking-wider">
                          Key Research Focus Areas:
                        </h4>
                        <ul className="space-y-2 text-sm text-secondary-text">
                          {dom.focus.map((item, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Practical Applications */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-accent uppercase tracking-wider">
                          Industrial & Clinical Applications:
                        </h4>
                        <ul className="space-y-2 text-sm text-secondary-text">
                          {dom.applications.map((item, i) => (
                            <li key={i} className="flex gap-2 items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                              <span>{item}</span>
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
    </div>
  );
}
