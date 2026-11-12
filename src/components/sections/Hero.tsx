"use client";

import { motion } from "framer-motion";
import { ArrowRight, Award } from "lucide-react";
import Button from "../ui/Button";
import Container from "../ui/Container";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden py-20 md:py-32">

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
            18+ Years of Research Leadership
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
          <div className="pt-6 grid grid-cols-3 gap-6 max-w-lg">
            <div>
              <span className="block text-2xl font-bold text-primary">500+</span>
              <span className="text-xs text-secondary-text">PG Student Training</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-primary">50+</span>
              <span className="text-xs text-secondary-text">Ph.D Scholars Completed</span>
            </div>
            <div>
              <span className="block text-2xl font-bold text-primary">10+</span>
              <span className="text-xs text-secondary-text">College & University MOUs</span>
            </div>
          </div>
        </div>

        {/* Right Column: Scientific Animation */}
        <div className="lg:col-span-5 flex justify-center items-center relative">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative w-full max-w-[280px] sm:max-w-[320px] md:max-w-[360px] aspect-[400/711] rounded-2xl overflow-hidden"
          >
            <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-50">
              <Image
                src="/hero-rightside.gif"
                alt="Chromopark Scientific Animation"
                fill
                unoptimized
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          {/* Floating background glowing orb behind the GIF */}
          <div className="absolute -z-10 w-72 h-72 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
        </div>
      </Container>
    </section>
  );
}
