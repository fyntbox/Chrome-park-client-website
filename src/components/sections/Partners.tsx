"use client";

import Container from "../ui/Container";

const associatedOrganizations = [
  "Roral Bioresearch, Chennai, TN, India",
  "Quantee Data Tech Pvt. Ltd., Chennai, TN, India",
  "Citrus Agro Vet, Namakkal, TN, India",
  "Ayngaran Agency, Namakkal, TN, India",
  "Jai Scientific, Coimbatore, TN, India",
  "JAS Scientific, Coimbatore, TN, India",
  "ABS Geno-informatics, Chennai, TN, India",
];

// Duplicate logos to enable seamless infinite scroll loop (-50% translateX)
const doubleLogos = [...associatedOrganizations, ...associatedOrganizations];

export default function Partners() {
  return (
    <section className="py-14 md:py-20 bg-white border-y border-border-custom/50 overflow-hidden">
      <Container>
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-accent">
            Consultancy & Industry Collaborations
          </h2>
          <p className="text-sm md:text-base text-secondary-text leading-relaxed">
            Providing scientific consultancy, technical assistance, research guidance and laboratory support to academic institutions, research organisations, and industrial partners.
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-widest text-slate-400 pt-1">
            Associated Organizations
          </p>
        </div>

        {/* Infinite Scroll Container */}
        <div className="relative w-full flex overflow-x-hidden">
          <div className="flex gap-12 sm:gap-16 py-4 animate-infinite-scroll whitespace-nowrap">
            {doubleLogos.map((org, index) => (
              <div
                key={index}
                className="inline-flex items-center text-slate-500 hover:text-primary transition-colors duration-300 text-sm font-semibold tracking-wide font-mono select-none"
              >
                {/* Accent bullet indicator */}
                <span className="w-2.5 h-2.5 rounded-full bg-accent mr-3 shrink-0" />
                {org}
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
