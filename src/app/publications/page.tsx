"use client";

import { useState } from "react";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import { Search, Calendar, FileText, ArrowRight, Download } from "lucide-react";

const allPublications = [
  {
    title: "Molecular Pathotyping and Antibiotic Susceptibility of Pathogens",
    journal: "Journal of Medical Microbiology & Diagnosis",
    year: "2024",
    category: "Microbiology",
    abstract: "This study evaluates Susceptibility Patterns of pathogens isolated from environmental samples in local hospital systems. We identified high resistance to ampicillin but strong susceptibility to gentamycin and doxycycline.",
    authors: "Sundaram A., George M., Venkatesh K.",
    doi: "10.4172/2161-0703.1000384",
  },
  {
    title: "Phytochemical Screening and Antifungal Activity of Herbal Formulations",
    journal: "International Journal of Phytomedicine",
    year: "2023",
    category: "Biochemistry",
    abstract: "Screening of therapeutic potentials in regional herbal extracts showing targeted inhibitor activity on fungal cell wall structures. Standard formulations showed 78% growth inhibition in test molds.",
    authors: "George M., Sundaram A.",
    doi: "10.5138/09750185.2482",
  },
  {
    title: "Optimized PCR Protocol for Soil Metagenomic DNA Extraction",
    journal: "Bioresource Technology Reports",
    year: "2023",
    category: "Biotechnology",
    abstract: "A refined method to extract topsoil metagenomic DNA avoiding humic acid contamination using polymer wash buffers. Yielded 4x higher purity DNA templates for PCR amplification.",
    authors: "Venkatesh K., Thorne R.",
    doi: "10.1016/j.biteb.2023.101452",
  },
  {
    title: "Biosynthesis of Silver Nanoparticles Using Plant Extracts and Antimicrobial Evaluation",
    journal: "Journal of Nanomedicine & Nanotechnology",
    year: "2022",
    category: "Biotechnology",
    abstract: "Ecofriendly biosynthesis of silver nanoparticles using leaf extract of Azadirachta indica. Showed strong synergistic antibacterial outcomes when combined with standard antibiotics.",
    authors: "George M., Thorne R.",
    doi: "10.4172/2157-7439.1000624",
  },
  {
    title: "Characterization of Cellulase Producing Bacteria Isolated from Compost Soil",
    journal: "Environmental Technology & Innovation",
    year: "2022",
    category: "Microbiology",
    abstract: "Isolation and enzymatic quantification of cellolytic bacteria. The isolates showed stable cellulase production under thermophilic conditions, suitable for composting processes.",
    authors: "Sundaram A., Venkatesh K.",
    doi: "10.1016/j.eti.2022.102341",
  },
  {
    title: "Analysis of Heavy Metal Biosorption Potentials of Pseudomonas Species",
    journal: "Waste and Biomass Valorization",
    year: "2021",
    category: "Life Sciences",
    abstract: "Investigating lead and cadmium biosorption efficiencies of Pseudomonas strains from industrial effluents. Strains demonstrated up to 92% recovery rates under optimized pH conditions.",
    authors: "Thorne R., Sundaram A.",
    doi: "10.1007/s12649-021-01452-y",
  },
];

export default function PublicationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedYear, setSelectedYear] = useState("all");
  const [selectedPaper, setSelectedPaper] = useState<typeof allPublications[0] | null>(null);

  // Filters
  const categories = ["all", "Microbiology", "Biotechnology", "Biochemistry", "Life Sciences"];
  const years = ["all", "2024", "2023", "2022", "2021"];

  const filteredPubs = allPublications.filter((pub) => {
    const matchesSearch =
      pub.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.journal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pub.authors.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "all" || pub.category === selectedCategory;
    const matchesYear = selectedYear === "all" || pub.year === selectedYear;

    return matchesSearch && matchesCategory && matchesYear;
  });

  return (
    <div className="space-y-16">
      {/* Page Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-4">
          <FadeUp>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text">
              Publications Archive
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Explore scientific publications, research breakthroughs, and peer-reviewed journals published by Chromopark scholars and consultants.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Main filter section */}
      <section className="pb-24">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left sidebar: Filter Controls */}
            <div className="lg:col-span-3 space-y-6 bg-light-bg/40 p-6 rounded-md border border-border-custom text-left">
              <h3 className="font-bold text-primary-text uppercase tracking-wider text-xs mb-4">
                Filter Articles
              </h3>

              {/* Search Bar */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border-custom bg-white rounded-md text-sm placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent transition-all duration-300"
                />
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              </div>

              {/* Category Filter */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full p-2 border border-border-custom bg-white rounded-md text-sm text-primary-text focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent"
                >
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === "all" ? "All Categories" : cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Year Filter */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Year
                </label>
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(e.target.value)}
                  className="w-full p-2 border border-border-custom bg-white rounded-md text-sm text-primary-text focus:outline-none focus:ring-1 focus:ring-accent/50 focus:border-accent"
                >
                  {years.map((yr) => (
                    <option key={yr} value={yr}>
                      {yr === "all" ? "All Years" : yr}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Right List: Publications results */}
            <div className="lg:col-span-9 space-y-6">
              {filteredPubs.length > 0 ? (
                <Stagger className="space-y-6">
                  {filteredPubs.map((pub, index) => (
                    <StaggerItem key={index}>
                      <Card className="p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 text-left hover:border-accent/40">
                        <div className="space-y-3 max-w-2xl">
                          <div className="flex flex-wrap gap-2 items-center">
                            <Badge variant="accent">{pub.category}</Badge>
                            <span className="inline-flex items-center text-xs text-secondary-text gap-1">
                              <Calendar className="w-3.5 h-3.5" />
                              {pub.year}
                            </span>
                          </div>
                          <h3 className="text-xl font-bold text-primary-text leading-snug">
                            {pub.title}
                          </h3>
                          <span className="block text-xs font-semibold text-accent italic">
                            {pub.journal}
                          </span>
                          <p className="text-xs text-secondary-text font-medium">
                            Authors: {pub.authors}
                          </p>
                        </div>

                        <div className="shrink-0 w-full md:w-auto">
                          <Button
                            onClick={() => setSelectedPaper(pub)}
                            variant="outline"
                            size="sm"
                            className="w-full md:w-auto font-semibold uppercase tracking-wider text-xs"
                          >
                            Read Abstract
                          </Button>
                        </div>
                      </Card>
                    </StaggerItem>
                  ))}
                </Stagger>
              ) : (
                <div className="text-center py-16 border border-dashed border-border-custom rounded-md bg-light-bg/25">
                  <FileText className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                  <h3 className="text-lg font-bold text-primary-text">No articles found</h3>
                  <p className="text-sm text-secondary-text mt-1">
                    Try adjusting your search criteria or category filter.
                  </p>
                </div>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Abstract Modal details */}
      <Modal
        isOpen={!!selectedPaper}
        onClose={() => setSelectedPaper(null)}
        title={selectedPaper?.title}
        size="lg"
      >
        {selectedPaper && (
          <div className="space-y-6 text-left">
            <div className="flex flex-wrap gap-3">
              <Badge variant="accent">{selectedPaper.category}</Badge>
              <Badge variant="outline">{selectedPaper.year}</Badge>
              <Badge variant="primary">SCOPUS INDEXED</Badge>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold text-primary uppercase tracking-wider">Journal Details:</span>
              <p className="text-sm font-semibold text-primary-text italic">{selectedPaper.journal}</p>
              <p className="text-xs text-secondary-text">DOI: {selectedPaper.doi}</p>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold text-primary uppercase tracking-wider">Authors:</span>
              <p className="text-sm text-primary-text">{selectedPaper.authors}</p>
            </div>

            <div className="space-y-2">
              <span className="block text-xs font-bold text-primary uppercase tracking-wider">Abstract Outline:</span>
              <p className="text-sm text-secondary-text leading-relaxed whitespace-pre-line">
                {selectedPaper.abstract}
              </p>
            </div>

            <div className="pt-6 border-t border-border-custom flex flex-col sm:flex-row gap-4 items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">Document Format: PDF Research Brief</span>
              <Button variant="secondary" size="sm" sweep icon={<Download className="w-4 h-4" />}>
                Download PDF Brief
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
