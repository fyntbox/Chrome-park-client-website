"use client";

import { useState } from "react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Modal from "../ui/Modal";
import { Microscope, FlaskConical, LayoutGrid, Award, Sliders } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const labsData = [
  {
    title: "Microbiology Core Facility",
    category: "labs",
    desc: "Equipped with biosafety cabinets, laminar air flows, shaking incubators, and autoclaves for microbial culture work.",
    icon: Microscope,
    features: ["Class II Biosafety Cabinet", "Bacterial Culturing Systems", "High-capacity Autoclave sterilization"],
  },
  {
    title: "Analytical Instrumentation",
    category: "equipment",
    desc: "Analytical suite featuring HPLC, UV-Vis Spectrophotometer, and chromatography apparatus for quantitative tests.",
    icon: Sliders,
    features: ["HPLC Quantitative Chromatography", "UV-Vis Spectrophotometry", "High-speed Centrifugation"],
  },
  {
    title: "Molecular Research Suite",
    category: "labs",
    desc: "Facilities optimized for genomic research, DNA amplification via PCR, gel electrophoresis, and imaging.",
    icon: FlaskConical,
    features: ["Thermocycler (PCR)", "Agarose Gel Electrophoresis", "Gel Documentation systems"],
  },
  {
    title: "Technical Workshops Area",
    category: "training",
    desc: "Classroom and workstation layout built for hands-on, high-density academic and training sessions.",
    icon: Award,
    features: ["Smart display demonstration panel", "Individually equipped work benches", "Pipetting workstations"],
  },
];

export default function Laboratory() {
  const [filter, setFilter] = useState("all");
  const [selectedLab, setSelectedLab] = useState<typeof labsData[0] | null>(null);

  const filteredLabs = filter === "all" ? labsData : labsData.filter((item) => item.category === filter);

  return (
    <section className="py-20 md:py-28 bg-light-bg/50">
      <Container>
        <SectionHeading
          eyebrow="Facilities"
          title="Laboratory Showcase"
          description="A tour of our research spaces, specialized instrumentation suites, and academic training zones."
        />

        {/* Filter Tabs */}
        <div className="flex justify-center gap-4 mb-12">
          {["all", "labs", "equipment", "training"].map((tab) => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all duration-300 border ${filter === tab
                  ? "bg-primary text-white border-transparent shadow-md"
                  : "bg-white text-secondary-text border-border-custom hover:bg-slate-50"
                }`}
            >
              {tab === "all" ? "All Features" : tab}
            </button>
          ))}
        </div>

        {/* Grid display */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredLabs.map((lab, index) => {
              const Icon = lab.icon;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={lab.title}
                >
                  <Card
                    onClick={() => setSelectedLab(lab)}
                    className="cursor-pointer h-full p-8 border border-border-custom bg-white hover:border-accent  transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-md bg-accent/10 text-accent flex items-center justify-center">
                        <Icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-primary-text group-hover:text-primary transition-colors duration-300">
                        {lab.title}
                      </h3>
                      <p className="text-sm text-secondary-text leading-relaxed">
                        {lab.desc}
                      </p>
                    </div>

                    <span className="block text-xs font-semibold text-accent uppercase tracking-wider mt-6">
                      Click to View Instruments
                    </span>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Detail Modal */}
        <Modal
          isOpen={!!selectedLab}
          onClose={() => setSelectedLab(null)}
          title={selectedLab?.title}
        >
          {selectedLab && (
            <div className="space-y-6 text-left">
              <p className="text-sm text-secondary-text leading-relaxed">
                {selectedLab.desc}
              </p>

              <div className="space-y-3">
                <h4 className="text-sm font-bold text-primary-text uppercase tracking-wider">
                  Featured Instruments & Specs:
                </h4>
                <ul className="grid grid-cols-1 gap-2 text-sm text-secondary-text">
                  {selectedLab.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </Modal>
      </Container>
    </section>
  );
}
