"use client";

import { useEffect, useState } from "react";
import { Phone, MessageSquare, ArrowUp, GraduationCap } from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

export default function FloatingQuickActions() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }

      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Circular progress math
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3 items-end">
      {/* WhatsApp Action */}
      <motion.a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 bg-[#25D366] text-white rounded-full flex items-center justify-center  hover:shadow-xl transition-shadow duration-300"
        aria-label="Chat on WhatsApp"
      >
        <MessageSquare className="w-5.5 h-5.5 fill-current" />
      </motion.a>

      {/* Call Action */}
      <motion.a
        href="tel:+919876543210"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center  hover:shadow-xl transition-shadow duration-300"
        aria-label="Call Us"
      >
        <Phone className="w-5 h-5 fill-current" />
      </motion.a>

      {/* Apply Action (Badge) */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        className="hidden md:flex"
      >
        <Link
          href="/programs"
          className="bg-accent text-white px-4 py-2 rounded-full  flex items-center gap-2 hover:bg-[#188562] transition-colors duration-300 font-semibold text-xs uppercase tracking-wider"
        >
          <GraduationCap className="w-4 h-4" />
          Apply Now
        </Link>
      </motion.div>

      {/* Scroll to Top with Progress Circle */}
      <AnimatePresence>
        {isVisible && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="relative w-12 h-12 bg-white rounded-full flex items-center justify-center  text-primary hover:text-accent transition-colors duration-300 focus:outline-none"
            aria-label="Scroll to top"
          >
            {/* Circular Progress SVG */}
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-slate-200"
                strokeWidth="2.5"
                fill="transparent"
              />
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-accent transition-all duration-100"
                strokeWidth="2.5"
                fill="transparent"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>
            <ArrowUp className="w-5 h-5 relative z-10" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
