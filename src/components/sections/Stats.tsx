"use client";

import Container from "../ui/Container";
import CounterAnimation from "../animations/CounterAnimation";
import FadeUp from "../animations/FadeUp";

const stats = [
  {
    value: 18,
    suffix: " Years",
    label: "Academic Legacy",
  },
  {
    value: 50,
    suffix: "+",
    label: "Ph.D Scholars Completed",
  },
  {
    value: 500,
    suffix: "+",
    label: "PG Student Training",
  },
  {
    value: 10,
    suffix: "+",
    label: "College & University MOUs",
  },
];

export default function Stats() {
  return (
    <section className="relative py-20 bg-[#061d2d] text-white overflow-hidden">
      {/* Background abstract structural lines */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <FadeUp key={index} delay={index * 0.1}>
              <div className="space-y-2">
                <span className="block text-4xl sm:text-5xl lg:text-6xl font-extrabold text-accent">
                  <CounterAnimation end={stat.value} suffix={stat.suffix} />
                </span>
                <span className="block text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-400">
                  {stat.label}
                </span>
              </div>
            </FadeUp>
          ))}
        </div>
      </Container>
    </section>
  );
}
