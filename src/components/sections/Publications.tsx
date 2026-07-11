"use client";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import Stagger, { StaggerItem } from "../animations/Stagger";
import { FileText, ArrowRight, Calendar } from "lucide-react";

const recentPublications = [
  {
    title: "Molecular Pathotyping and Antibiotic Susceptibility of Pathogens",
    journal: "Journal of Medical Microbiology & Diagnosis",
    year: "2024",
    category: "Microbiology",
    abstract: "This study evaluates Susceptibility Patterns of pathogens isolated from environmental samples in local hospital systems.",
  },
  {
    title: "Phytochemical Screening and Antifungal Activity of Herbal Formulations",
    journal: "International Journal of Phytomedicine",
    year: "2023",
    category: "Biochemistry",
    abstract: "Screening of therapeutic potentials in regional herbal extracts showing targeted inhibitor activity on fungal cell wall structures.",
  },
  {
    title: "Optimized PCR Protocol for Soil Metagenomic DNA Extraction",
    journal: "Bioresource Technology Reports",
    year: "2023",
    category: "Biotechnology",
    abstract: "A refined method to extract topsoil metagenomic DNA avoiding humic acid contamination using polymer wash buffers.",
  },
];

export default function Publications() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <Container>
        <SectionHeading
          eyebrow="Research Outputs"
          title="Recent Publications"
          description="Explore highlights of scientific papers published in indexed international journals by our consultants and scholars."
        />

        <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {recentPublications.map((pub, index) => (
            <StaggerItem key={index}>
              <Card className="h-full flex flex-col justify-between p-6">
                <div className="space-y-4">
                  {/* Category and Year */}
                  <div className="flex items-center justify-between">
                    <Badge variant="accent">{pub.category}</Badge>
                    <div className="flex items-center gap-1 text-xs text-secondary-text">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{pub.year}</span>
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-primary-text line-clamp-2 leading-snug">
                    {pub.title}
                  </h3>
                  
                  <span className="block text-xs font-semibold text-accent italic">
                    {pub.journal}
                  </span>

                  <p className="text-xs text-secondary-text leading-relaxed line-clamp-3 pt-2">
                    {pub.abstract}
                  </p>
                </div>

                <div className="pt-6 border-t border-border-custom/50 mt-6 flex justify-between items-center">
                  <span className="text-xs font-mono text-slate-400">Indexed: SCOPUS</span>
                  <a
                    href="/publications"
                    className="inline-flex items-center text-xs font-bold text-primary hover:text-accent transition-colors duration-200"
                  >
                    View Abstract
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="text-center">
          <Button href="/publications" variant="outline" icon={<FileText className="w-4 h-4" />}>
            View Publications Archive
          </Button>
        </div>
      </Container>
    </section>
  );
}
