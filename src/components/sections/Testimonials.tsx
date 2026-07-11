"use client";

import { useState } from "react";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const testimonials = [
  {
    quote: "The hands-on internship at Chromopark gave me exposure to molecular analysis and instrument setups that weren't covered in my college curriculum. I've now secured a role as a research trainee.",
    author: "Priyanka Sen",
    role: "M.Sc. Biotechnology Graduate",
    rating: 5,
  },
  {
    quote: "As a research guide, I appreciate Chromopark's technical infrastructure. They provided excellent dissertation support, project execution facilities, and assisted with indexed publication steps.",
    author: "Dr. K. Raghavan",
    role: "Associate Professor, Life Sciences Department",
    rating: 5,
  },
  {
    quote: "Their training sessions on HPLC and UV-Vis spectrophotometry are extremely methodical. The mentors are patient and focus heavily on practical trouble-shooting capabilities.",
    author: "Rahul Mehta",
    role: "Pharmaceutical Quality Control Analyst",
    rating: 5,
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-20 md:py-28 bg-white overflow-hidden">
      <Container>
        <SectionHeading
          eyebrow="Success Stories"
          title="Scholars & Partners Feedback"
          description="Read experiences and results achieved by students, faculty members, and research associates at Chromopark."
        />

        <div className="relative max-w-3xl mx-auto mt-12">
          {/* Main Slider Card */}
          <div className="relative z-10 min-h-[260px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                <Card hoverable={false} className="p-8 md:p-12 text-center bg-light-bg/40 border border-border-custom relative overflow-hidden">
                  <Quote className="w-10 h-10 text-accent/20 mx-auto mb-6" />
                  
                  {/* Rating Stars */}
                  <div className="flex justify-center gap-1 mb-6 text-amber-500">
                    {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  <p className="text-base md:text-lg text-primary-text font-medium leading-relaxed mb-8 italic">
                    &ldquo;{testimonials[activeIndex].quote}&rdquo;
                  </p>

                  <div className="space-y-1">
                    <h4 className="font-bold text-primary">{testimonials[activeIndex].author}</h4>
                    <span className="text-xs text-secondary-text">{testimonials[activeIndex].role}</span>
                  </div>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Buttons */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-border-custom flex items-center justify-center text-secondary-text hover:text-primary hover:bg-slate-50 transition-colors duration-200"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-border-custom flex items-center justify-center text-secondary-text hover:text-primary hover:bg-slate-50 transition-colors duration-200"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Container>
    </section>
  );
}
