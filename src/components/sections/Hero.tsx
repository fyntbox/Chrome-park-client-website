"use client";

import { motion } from "framer-motion";
import { ArrowRight, Microscope, FlaskConical, Award } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-20 md:py-32">
      {/* Floating background particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/10 w-64 h-64 bg-accent/5 rounded-full blur-3xl animate-[pulse_6s_infinite]" />
        <div className="absolute bottom-1/4 right-1/10 w-80 h-80 bg-primary/5 rounded-full blur-3xl animate-[pulse_8s_infinite_1s]" />
      </div>

      <Container className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Content */}
        <div className="lg:col-span-7 text-left space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/10 bg-primary/5 text-primary text-xs font-semibold uppercase tracking-wider"
          >
            <Award className="w-3.5 h-3.5" />
            15+ Years of Research Leadership
          </motion.div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-primary-text leading-[1.1] tracking-tight">
            Advancing Science. <br />
            <span className="text-accent">Empowering Minds.</span>
          </h1>

          <p className="text-lg text-secondary-text max-w-xl leading-relaxed">
            Chromopark Research Centre is a premier institution driving scientific discovery and providing advanced internships, academic projects, and professional consultancy in life sciences.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Button href="/programs" variant="secondary" size="lg" sweep icon={<ArrowRight className="w-5 h-5" />}>
              Explore Programs
            </Button>
            <Button href="/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>

          {/* Core Trust Indicators */}
          <div className="pt-6 border-t border-border-custom/60 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <span className="block text-2xl font-bold text-primary">35+</span>
              <span className="text-xs text-secondary-text">Publications</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-primary">500+</span>
              <span className="text-xs text-secondary-text">Scholars Trained</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-primary">10+</span>
              <span className="text-xs text-secondary-text">University MOUs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Scientific Illustration */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-[420px] aspect-square rounded-2xl bg-white border border-border-custom shadow-xl flex items-center justify-center p-8 relative"
          >
            {/* Background decorative circles */}
            <div className="absolute inset-4 rounded-full border border-dashed border-border-custom/80 animate-[spin_60s_linear_infinite]" />
            <div className="absolute inset-16 rounded-full border border-accent/10" />

            {/* Glowing laboratory elements */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="relative z-10 w-44 h-44 text-primary"
            >
              {/* Custom High-Fidelity SVG Molecule & Microscope */}
              <svg viewBox="0 0 200 200" className="w-full h-full">
                {/* Microscope Base */}
                <path d="M50 170 h100 M60 170 L80 150 h40 L140 170" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M100 150 V110" stroke="currentColor" strokeWidth="6" fill="none" />
                
                {/* Arm & Stage */}
                <path d="M100 110 A 30 30 0 0 0 130 80 V50" stroke="currentColor" strokeWidth="6" strokeLinecap="round" fill="none" />
                <path d="M85 110 h30" stroke="currentColor" strokeWidth="4" strokeLinecap="round" fill="none" />
                
                {/* Tube & Eyepiece */}
                <line x1="85" y1="50" x2="115" y2="85" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
                <line x1="75" y1="40" x2="95" y2="60" stroke="currentColor" strokeWidth="6" />
                
                {/* Condenser/Light */}
                <circle cx="100" cy="130" r="5" fill="#1FA67A" className="animate-ping" />
                
                {/* Adjustment Knobs */}
                <circle cx="120" cy="95" r="4" fill="currentColor" />
                <circle cx="125" cy="80" r="3" fill="currentColor" />

                {/* Floating DNA strand elements around */}
                <path d="M20 50 C 40 40, 40 60, 60 50 C 80 40, 80 60, 100 50" stroke="#1FA67A" strokeWidth="2" fill="none" strokeDasharray="3 3" />
                <path d="M20 60 C 40 70, 40 50, 60 60 C 80 70, 80 50, 100 60" stroke="#0B3C5D" strokeWidth="2" fill="none" strokeDasharray="3 3" />
                <line x1="30" y1="53" x2="30" y2="58" stroke="#6B7280" strokeWidth="1" />
                <line x1="50" y1="53" x2="50" y2="58" stroke="#6B7280" strokeWidth="1" />
                <line x1="70" y1="53" x2="70" y2="58" stroke="#6B7280" strokeWidth="1" />
                <line x1="90" y1="53" x2="90" y2="58" stroke="#6B7280" strokeWidth="1" />
              </svg>
            </motion.div>

            {/* Small Floating Icons */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 0.5 }}
              className="absolute top-10 left-10 p-2.5 bg-white border border-border-custom rounded-md shadow-md text-accent"
            >
              <FlaskConical className="w-5 h-5" />
            </motion.div>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1 }}
              className="absolute bottom-12 right-10 p-2.5 bg-white border border-border-custom rounded-md shadow-md text-primary"
            >
              <Microscope className="w-5 h-5" />
            </motion.div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
