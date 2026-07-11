"use client";

import { motion } from "framer-motion";
import Button from "../ui/Button";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import { ArrowRight, ShieldCheck, Award } from "lucide-react";

export default function Welcome() {
  return (
    <section className="py-20 md:py-28 bg-light-bg/50">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual Mockup */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square max-w-[400px] mx-auto bg-[#0b3c5d] rounded-2xl p-6 shadow-xl text-white flex flex-col justify-between overflow-hidden"
            >
              {/* Abstract decorative grid */}
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px] opacity-10" />

              {/* Lab Interface Mockup */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500" />
                </div>
                <span className="text-[10px] text-slate-400 font-mono tracking-widest">CHROMOSCAN V1.4</span>
              </div>

              {/* Animated Graph / Lab results */}
              <div className="flex-grow flex items-center justify-center py-6 relative z-10">
                <svg viewBox="0 0 200 100" className="w-full h-full max-h-32 text-accent">
                  {/* Grid Lines */}
                  <line x1="0" y1="20" x2="200" y2="20" stroke="rgba(255,255,255,0.05)" />
                  <line x1="0" y1="50" x2="200" y2="50" stroke="rgba(255,255,255,0.05)" />
                  <line x1="0" y1="80" x2="200" y2="80" stroke="rgba(255,255,255,0.05)" />
                  
                  {/* Waveforms */}
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2, ease: "easeInOut" }}
                    d="M0,80 Q25,20 50,50 T100,20 T150,80 T200,40"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                  />
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 2.5, ease: "easeInOut", delay: 0.3 }}
                    d="M0,50 Q40,90 80,40 T160,70 T200,20"
                    fill="none"
                    stroke="#00C4FF"
                    strokeWidth="2.5"
                    opacity="0.5"
                  />
                </svg>
              </div>

              {/* Status bar */}
              <div className="flex items-center justify-between border-t border-white/10 pt-4 text-xs font-mono relative z-10">
                <div className="flex items-center gap-1.5 text-accent">
                  <ShieldCheck className="w-4 h-4" />
                  <span>ANALYSIS ACTIVE</span>
                </div>
                <span className="text-slate-400">99.8% ACCURACY</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Narrative */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6 text-left">
            <SectionHeading
              eyebrow="Our Story"
              title="Pioneering Scientific Discovery & Training"
              align="left"
              className="mb-0 md:mb-0!"
            />

            <p className="text-secondary-text leading-relaxed">
              Established in 2011, Chromopark Research Centre has evolved into a premier research institution recognized for its academic contribution. Our facility integrates state-of-the-art laboratory testing equipment with expert scientific consultancy to solve industrial research hurdles.
            </p>

            <p className="text-secondary-text leading-relaxed">
              We guide students, university scholars, and pharmaceutical consultants through comprehensive hands-on internships, project facilitation, and publishing pipelines in major indexed research journals.
            </p>

            {/* List features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-primary-text">ISO Certified Standards</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent shrink-0">
                  <Award className="w-4 h-4" />
                </div>
                <span className="text-sm font-semibold text-primary-text">Expert Research Mentors</span>
              </div>
            </div>

            <div className="pt-2">
              <Button href="/about" variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
