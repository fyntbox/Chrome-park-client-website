"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import { Microscope, FlaskConical, Dna, Brain, Leaf, ShieldAlert, Sliders, Layers, Layout, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

const facilities = [
  {
    title: "UV-Vis Spectrophotometer",
    category: "Instruments",
    desc: "Analytical scan device measuring absorbance profiles across UV and visible light bandwidths.",
    specs: [
      "Double beam scanning optics",
      "Wavelength range: 190nm - 1100nm",
      "Quantitative concentration scans & enzyme kinetics software",
    ],
    usage: "Estimating protein concentrations, enzyme assay velocities, and phytochemical UV profiles.",
    icon: Sliders,
  },
  {
    title: "Class II Biosafety Cabinet",
    category: "Equipment",
    desc: "Certified biosafety cabinet ensuring operator, product, and environmental protection during pathogen tests.",
    specs: [
      "99.999% efficiency HEPA filter circulation",
      "UV germicidal lamp for cleanroom sterilization",
      "Zoned negative pressure exhaust vector",
    ],
    usage: "Safe handling of pathogenic isolates, clinical samples, and cell culture passages.",
    icon: Microscope,
  },
  {
    title: "PCR Thermocycler",
    category: "Instruments",
    desc: "Precision thermal gradient block optimized for DNA template amplification sequences.",
    specs: [
      "Peltier-based temperature blocks",
      "Gradient range: 30°C - 99°C",
      "96-well format supporting microtubes and plates",
    ],
    usage: "Metagenomic DNA amplification, pathogenic genotype identification, and gene markers verification.",
    icon: Layers,
  },
  {
    title: "Autoclave Sterilizer",
    category: "Equipment",
    desc: "Vertical high-pressure steam sterilizer for decontamination and agar media preparation.",
    specs: [
      "Max operating pressure: 15-20 psi",
      "Temperature settings up to 121°C",
      "Auto release valve safety mechanisms",
    ],
    usage: "Sterilizing prepared culture media, glassware, and safe disposal of microbial wastes.",
    icon: Microscope,
  },
  {
    title: "Horizontal Laminar Air Flow",
    category: "Equipment",
    desc: "Working chamber designed to prevent particulate contamination of sterile cultures.",
    specs: [
      "Ultra-clean horizontal air sweep velocity",
      "Washable polyurethane pre-filter",
      "Built-in gas/gas-cock fixtures",
    ],
    usage: "Fungal culture inoculations, media plate pouring, and sterile solution transfers.",
    icon: Layout,
  },
  {
    title: "Analytical HPLC System",
    category: "Instruments",
    desc: "High-performance liquid chromatography setup for separation and identification of extract compounds.",
    specs: [
      "Isocratic & gradient solvent delivery pumps",
      "High-sensitivity UV detector module",
      "Manual and auto loop injectors support",
    ],
    usage: "Phytochemical screening, drug purity tests, and compound separation projects.",
    icon: Sliders,
  },
];

export default function ResearchPage() {
  const [filter, setFilter] = useState("all");
  const [selectedFacility, setSelectedFacility] = useState<typeof facilities[0] | null>(null);

  const categories = ["all", "Instruments", "Equipment"];
  const filteredFacilities = filter === "all" ? facilities : facilities.filter((f) => f.category === filter);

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
      <section>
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

      {/* Embedded Laboratory Facilities Section */}
      <section className="py-20 border-t border-border-custom/40 bg-light-bg/30">
        <Container>
          <SectionHeading
            eyebrow="Infrastructure"
            title="Laboratory Facilities & Equipment"
            description="Browse our collection of scientific instruments, biosafety chambers, autoclave systems, and HPLC chromatography analyzers."
          />

          {/* Tab Filter */}
          <div className="flex justify-center gap-4 mb-12">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all duration-300 border ${filter === tab
                    ? "bg-primary text-white border-transparent shadow-md"
                    : "bg-white text-secondary-text border-border-custom hover:bg-slate-50"
                  }`}
              >
                {tab === "all" ? "All Equipment" : tab}
              </button>
            ))}
          </div>

          {/* Facilities Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredFacilities.map((fac) => {
                const Icon = fac.icon;
                return (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    key={fac.title}
                  >
                    <Card
                      onClick={() => setSelectedFacility(fac)}
                      className="cursor-pointer h-full p-6 border border-border-custom bg-white hover:border-accent  transition-all group flex flex-col justify-between"
                    >
                      <div className="space-y-4 text-left">
                        <div className="flex justify-between items-start">
                          <div className="w-10 h-10 rounded-md bg-accent/15 text-accent flex items-center justify-center">
                            <Icon className="w-5 h-5" />
                          </div>
                          <Badge variant="outline" className="text-[10px]">{fac.category}</Badge>
                        </div>
                        <h3 className="text-base font-bold text-primary-text group-hover:text-primary transition-colors duration-300">
                          {fac.title}
                        </h3>
                        <p className="text-xs text-secondary-text leading-relaxed line-clamp-2">
                          {fac.desc}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border-custom/50 mt-4 flex justify-between items-center text-[10px] font-semibold text-accent uppercase tracking-wider">
                        <span>Specifications</span>
                        <Info className="w-3.5 h-3.5" />
                      </div>
                    </Card>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </Container>
      </section>

      {/* Lightbox Modal */}
      <Modal
        isOpen={!!selectedFacility}
        onClose={() => setSelectedFacility(null)}
        title={selectedFacility?.title}
      >
        {selectedFacility && (
          <div className="space-y-6 text-left">
            <div className="flex gap-2">
              <Badge variant="accent">{selectedFacility.category}</Badge>
              <Badge variant="primary">ISO 9001 APPROVED</Badge>
            </div>

            <p className="text-sm text-secondary-text leading-relaxed">
              {selectedFacility.desc}
            </p>

            <div className="space-y-2.5">
              <span className="block text-xs font-bold text-primary uppercase tracking-wider">Technical Specifications:</span>
              <ul className="space-y-2 text-sm text-secondary-text">
                {selectedFacility.specs.map((spec, i) => (
                  <li key={i} className="flex gap-2 items-start">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-2.5 pt-4 border-t border-border-custom/50">
              <span className="block text-xs font-bold text-primary uppercase tracking-wider">Core Applications:</span>
              <p className="text-sm text-secondary-text leading-relaxed">
                {selectedFacility.usage}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
