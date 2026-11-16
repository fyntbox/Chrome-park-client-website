"use client";

import { motion } from "framer-motion";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";

const milestones = [
  {
    year: "2008",
    title: "Chromopark Founded",
    description: "Launched our first laboratory space focused on Microbiology testing services.",
  },
  {
    year: "2014",
    title: "First Publication",
    description: "Published research on molecular pathotyping in a peer-reviewed academic journal.",
  },
  {
    year: "2017",
    title: "100 Students Milestone",
    description: "Expanded academic support to over 100 graduate and postgraduate thesis scholars.",
  },
  {
    year: "2020",
    title: "10+ MOUs Signed",
    description: "Forged strategic partnerships with top tier regional universities and colleges.",
  },
  {
    year: "2023",
    title: "500+ Students & 35+ Papers",
    description: "Reached landmark figures in curriculum training and international publications.",
  },
  {
    year: "Present",
    title: "State-of-the-Art Future",
    description: "Deploying AI-assisted analytical tools and launching digital training platforms.",
  },
];

export default function Timeline() {
  return (
    <section className="py-20 md:py-28 bg-light-bg/50 overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Milestones"
          title="Our Journey Timeline"
          description="A chronological look at our path of academic leadership, scientific research, and growth over 18 years."
        />

        {/* Timeline Path */}
        <div className="relative max-w-4xl mx-auto mt-16 md:mt-24">
          {/* Vertical Center Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-slate-200 -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12 md:space-y-16">
            {milestones.map((milestone, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-start md:items-center">
                  {/* Circle Marker */}
                  <motion.div
                    initial={{ scale: 0.6, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.05 }}
                    className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-accent border-4 border-white shadow-md -translate-x-1/2 z-10"
                  />

                  {/* Left Column (Desktop) / Full on Mobile if Even */}
                  {isEven ? (
                    <div className="w-full md:w-1/2 pl-12 md:pl-0 md:pr-12 md:text-right">
                      <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                      >
                        <Card hoverable={false} className="inline-block text-left max-w-md bg-white border border-border-custom">
                          <span className="text-accent font-bold text-lg block mb-1">{milestone.year}</span>
                          <h4 className="text-lg font-bold text-primary-text mb-2">{milestone.title}</h4>
                          <p className="text-sm text-secondary-text leading-relaxed">{milestone.description}</p>
                        </Card>
                      </motion.div>
                    </div>
                  ) : (
                    <div className="hidden md:block md:w-1/2 md:pr-12" aria-hidden="true" />
                  )}

                  {/* Right Column (Desktop) / Full on Mobile if Odd */}
                  {!isEven ? (
                    <div className="w-full md:w-1/2 pl-12 md:pl-12">
                      <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                      >
                        <Card hoverable={false} className="inline-block text-left max-w-md bg-white border border-border-custom">
                          <span className="text-accent font-bold text-lg block mb-1">{milestone.year}</span>
                          <h4 className="text-lg font-bold text-primary-text mb-2">{milestone.title}</h4>
                          <p className="text-sm text-secondary-text leading-relaxed">{milestone.description}</p>
                        </Card>
                      </motion.div>
                    </div>
                  ) : (
                    <div className="hidden md:block md:w-1/2 md:pl-12" aria-hidden="true" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
