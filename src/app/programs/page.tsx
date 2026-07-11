"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Accordion from "@/components/ui/Accordion";
import Badge from "@/components/ui/Badge";
import Modal from "@/components/ui/Modal";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import { Clock, Calendar, CheckCircle2, ArrowRight, Image as ImageIcon, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const programsData = [
  {
    title: "Scientific Internship",
    description: "Immersive laboratory training designed to teach core protocols and build operational competencies in Life Sciences.",
    duration: "15 to 30 Days",
    eligibility: "B.Sc / M.Sc / B.Tech / M.Tech in Life Sciences",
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
    duration: "3 to 6 Months",
    eligibility: "Final Year Undergrad / Postgraduate Scholars",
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
    duration: "7 to 15 Days",
    eligibility: "Students, Scholars & Quality Control Professionals",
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
    duration: "1 to 3 Days",
    eligibility: "Open to students, faculty, and industry associates",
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

const galleryData = [
  {
    title: "HPLC Quantitative Training Session",
    category: "Workshops",
    date: "March 2024",
    desc: "Postgraduate scholars receiving hands-on instructions on loading columns, adjusting flow rates, and scanning chromatograms.",
  },
  {
    title: "Pathological Isolation and Culturing",
    category: "Research",
    date: "February 2024",
    desc: "Bacterial inoculation trials and disk diffusion assays performed inside Class II Biosafety Cabinets.",
  },
  {
    title: "Genomic DNA PCR Amplification",
    category: "Students",
    date: "October 2023",
    desc: "Student interns preparing PCR tubes, setting temperature parameters on thermocyclers, and loading agarose gel templates.",
  },
  {
    title: "Herbal Formulation Compounding Workshop",
    category: "Workshops",
    date: "September 2023",
    desc: "Demonstration of Soxhlet extraction methods, compound concentration, and in-vitro antioxidant testing.",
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
    content: "Yes. Chromopark is an ISO certified research organization with 15+ years of academic standing. Our certificates and project reports are widely accepted by colleges, universities, and pharmaceutical quality control departments.",
  },
];

export default function ProgramsPage() {
  const [filter, setFilter] = useState("all");
  const [selectedItem, setSelectedItem] = useState<typeof galleryData[0] | null>(null);

  const categories = ["all", "Workshops", "Research", "Students"];
  const filteredItems = filter === "all" ? galleryData : galleryData.filter((item) => item.category === filter);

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

                    <div className="pt-4 space-y-3 text-sm text-secondary-text border-t border-border-custom/50">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-accent shrink-0" />
                        <span><strong>Duration:</strong> {prog.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-primary shrink-0" />
                        <span><strong>Eligibility:</strong> {prog.eligibility}</span>
                      </div>
                    </div>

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

      {/* Embedded Photo Gallery */}
      <section className="py-20 border-t border-border-custom/40">
        <Container>
          <SectionHeading
            eyebrow="Campus Life"
            title="Training & Workshop Gallery"
            description="Explore snapshots showing laboratory activities, instrumentation training runs, and academic workshop sessions."
          />

          {/* Tab Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-md transition-all duration-300 border ${filter === tab
                  ? "bg-primary text-white border-transparent shadow-md"
                  : "bg-white text-secondary-text border-border-custom hover:bg-slate-50"
                  }`}
              >
                {tab === "all" ? "All Photos" : tab}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={item.title}
                >
                  <Card
                    onClick={() => setSelectedItem(item)}
                    className="cursor-pointer h-full border border-border-custom bg-white hover:border-accent  transition-all group flex flex-col justify-between"
                  >
                    <div className="space-y-4 text-left">
                      <div className="aspect-video w-full rounded-md bg-[#0b3c5d]/10 flex items-center justify-center text-primary group-hover:bg-accent/10 group-hover:text-accent transition-all duration-300 relative overflow-hidden">
                        <ImageIcon className="w-8 h-8 opacity-45" />
                        <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:12px_12px] opacity-15" />
                      </div>

                      <div className="flex justify-between items-center pt-2">
                        <Badge variant="accent">{item.category}</Badge>
                        <span className="text-[10px] text-secondary-text">{item.date}</span>
                      </div>

                      <h3 className="text-base font-bold text-primary-text group-hover:text-primary transition-colors duration-300">
                        {item.title}
                      </h3>
                      <p className="text-xs text-secondary-text leading-relaxed line-clamp-2">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-border-custom/50 mt-4 flex justify-between items-center text-[10px] font-semibold text-accent uppercase tracking-wider">
                      <span>View Details</span>
                      <Info className="w-3.5 h-3.5" />
                    </div>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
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

      {/* Lightbox Modal */}
      <Modal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        title={selectedItem?.title}
      >
        {selectedItem && (
          <div className="space-y-6 text-left">
            <div className="aspect-video w-full rounded-md bg-[#0b3c5d] flex flex-col items-center justify-center text-white relative overflow-hidden p-6 text-center">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />
              <ImageIcon className="w-8 h-8 text-accent mb-2" />
              <span className="block text-xs font-semibold text-accent uppercase tracking-widest">CHROMOPARK SCIENTIFIC RECORD</span>
            </div>

            <div className="flex gap-2">
              <Badge variant="accent">{selectedItem.category}</Badge>
              <Badge variant="outline">{selectedItem.date}</Badge>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold text-primary uppercase tracking-wider">Activity Description:</span>
              <p className="text-sm text-secondary-text leading-relaxed">
                {selectedItem.desc}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
