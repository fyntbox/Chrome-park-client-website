"use client";

import Container from "../ui/Container";
import Button from "../ui/Button";
import FadeUp from "../animations/FadeUp";
import { ArrowRight, Mail } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-20 md:py-24 bg-white">
      <Container>
        <div className="relative rounded-2xl bg-[#061d2d] text-white p-8 md:p-16 overflow-hidden shadow-2xl border border-primary/20">
          {/* Subtle background glow highlights */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
            <FadeUp>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                Ready to Begin Your <br />
                <span className="text-accent">Scientific Journey?</span>
              </h2>
            </FadeUp>

            <FadeUp delay={0.1}>
              <p className="text-slate-300 text-base md:text-lg max-w-xl mx-auto leading-relaxed">
                Apply for hands-on student internships, register your research dissertation, or consult with our lab instructors today.
              </p>
            </FadeUp>

            <FadeUp delay={0.2} className="flex flex-wrap justify-center gap-4 pt-4">
              <Button href="/programs" variant="secondary" size="lg" sweep icon={<ArrowRight className="w-4 h-4" />}>
                Apply for Internship
              </Button>
              <Button href="/contact" variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 hover:border-white/40">
                Contact Us
              </Button>
            </FadeUp>
          </div>
        </div>
      </Container>
    </section>
  );
}
