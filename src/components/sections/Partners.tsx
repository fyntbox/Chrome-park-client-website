"use client";

import Container from "../ui/Container";

const partnerLogos = [
  "St. Xavier College",
  "Nirmala Academy",
  "Loyola Institute",
  "Kovai Biotech Centre",
  "PSG Science College",
  "Bharathiar Univ Faculty",
];

// Duplicate logos to enable seamless infinite scroll loop
const doubleLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

export default function Partners() {
  return (
    <section className="py-12 bg-white border-y border-border-custom/50 overflow-hidden">
      <Container>
        <p className="text-center text-xs font-semibold uppercase tracking-wider text-slate-400 mb-8">
          Academic Collaborations & Institutional MOUs
        </p>

        {/* Infinite Scroll Container */}
        <div className="relative w-full flex overflow-x-hidden">
          <div className="flex gap-16 py-4 animate-infinite-scroll whitespace-nowrap">
            {doubleLogos.map((logo, index) => (
              <div
                key={index}
                className="inline-flex items-center text-slate-400 hover:text-primary transition-colors duration-300 text-sm font-semibold tracking-wide font-mono select-none"
              >
                {/* SVG Mock logo icon */}
                <span className="w-2.5 h-2.5 rounded-full bg-accent mr-2" />
                {logo}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
