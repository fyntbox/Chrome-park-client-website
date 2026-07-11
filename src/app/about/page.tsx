import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import FadeUp from "@/components/animations/FadeUp";
import Stagger, { StaggerItem } from "@/components/animations/Stagger";
import { ShieldCheck, Award, Heart, Sparkles, Microscope, Users } from "lucide-react";

export const metadata = {
  title: "About Our Research Centre",
  description: "Learn about the mission, vision, history, and scientific leadership team driving discovery at Chromopark Research Centre.",
};

const values = [
  {
    title: "Scientific Integrity",
    description: "Maintaining strict adherence to scientific methods, validation trials, and ethical research protocols.",
    icon: ShieldCheck,
  },
  {
    title: "Innovation First",
    description: "Continuously updating our workflows, equipment, and teaching methods to align with molecular and cellular discoveries.",
    icon: Sparkles,
  },
  {
    title: "Mentorship Culture",
    description: "Investing heavily in students, helping them grasp complex lab techniques and achieve successful publications.",
    icon: Users,
  },
  {
    title: "Academic Trust",
    description: "Fostering long-term collaborations with educational institutions and maintaining high standards in dissertation outputs.",
    icon: Award,
  },
];

const scientificPanel = [
  {
    name: "Dr. A. Sundaram",
    role: "Director & Lead Scientist",
    organization: "Chromopark Research Centre",
    focus: ["Genomics", "Pathology"],
    bio: "Ph.D. in Microbiology with 20+ years of industrial research experience. Expert in molecular pathotyping and bacterial characterization.",
  },
  {
    name: "Dr. Miriam George",
    role: "Head of Biotechnology",
    organization: "Chromopark Research Centre",
    focus: ["Biotech", "Phytochemistry"],
    bio: "Ph.D. in Biotechnology. Specializes in plant tissue culture, phytochemical Soxhlet extractions, and bio-activity assays.",
  },
  {
    name: "Prof. K. Venkatesh",
    role: "Senior Academic Mentor",
    organization: "Affiliated Faculty (Retd.)",
    focus: ["Biochemistry", "Thesis Coach"],
    bio: "M.Sc., M.Phil. Former Head of Biochemistry. Over 15 years coaching dissertation structures and formatting research papers.",
  },
  {
    name: "Dr. Rachel Thorne",
    role: "Advisory Consultant",
    organization: "Kovai Biotech Centre",
    focus: ["Enzymes", "Metagenomics"],
    bio: "Ph.D. in Industrial Biotechnology. Expert in enzyme screening, soil metagenomics, and biological wastewater effluents.",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-20">
      {/* Hero Header */}
      <section className="bg-gradient-to-b from-[#0b3c5d]/5 to-transparent py-16">
        <Container className="text-center space-y-4">
          <FadeUp>
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary-text">
              About Chromopark
            </h1>
          </FadeUp>
          <FadeUp delay={0.1}>
            <p className="text-base md:text-lg text-secondary-text max-w-2xl mx-auto leading-relaxed">
              Learn about our 15-year history of academic leadership, scientific research excellence, and our dedicated team of mentors.
            </p>
          </FadeUp>
        </Container>
      </section>

      {/* Story / Mission & Vision */}
      <section>
        <Container className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <FadeUp className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">Our Story</h2>
            <p className="text-secondary-text leading-relaxed text-sm">
              Chromopark Research Centre was founded in 2011 with the goal of providing state-of-the-art laboratory testing facilities and high-quality academic mentoring to life science students. Over the years, we have expanded from a single testing lab into a multi-departmental research hub serving hundreds of universities, research scholars, and corporate consultants.
            </p>
            <p className="text-secondary-text leading-relaxed text-sm">
              We specialize in bridging the gap between theoretical university curriculums and practical, industry-grade research techniques, helping students and professionals build real-world lab skills.
            </p>
          </FadeUp>

          <FadeUp className="space-y-6 bg-light-bg/40 border border-border-custom p-8 rounded-md">
            <h2 className="text-2xl md:text-3xl font-bold text-primary">Mission & Vision</h2>
            <div className="space-y-4">
              <div>
                <span className="block text-xs font-bold text-accent uppercase tracking-wider mb-1">Our Mission</span>
                <p className="text-secondary-text leading-relaxed text-sm">
                  To democratize access to advanced scientific research facilities, providing high-fidelity training, reliable laboratory project coaching, and publication advisory of international standards.
                </p>
              </div>
              <div className="border-t border-border-custom/50 pt-4">
                <span className="block text-xs font-bold text-accent uppercase tracking-wider mb-1">Our Vision</span>
                <p className="text-secondary-text leading-relaxed text-sm">
                  To become a leading global research organization recognized for bridging biotechnology education and industrial application, creating a community of skilled scientific innovators.
                </p>
              </div>
            </div>
          </FadeUp>
        </Container>
      </section>

      {/* Core Values */}
      <section className="bg-light-bg/40 border-y border-border-custom/40 py-20">
        <Container>
          <SectionHeading
            eyebrow="Commitment"
            title="Our Core Values"
            description="The principles that guide our laboratory workflows, academic training modules, and institutional collaborations."
          />

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((val, i) => {
              const Icon = val.icon;
              return (
                <StaggerItem key={i}>
                  <Card className="h-full bg-white border border-border-custom p-6">
                    <div className="w-10 h-10 rounded-md bg-accent/10 text-accent flex items-center justify-center mb-4">
                      <Icon className="w-5.5 h-5.5" />
                    </div>
                    <h3 className="text-lg font-bold text-primary-text mb-2">{val.title}</h3>
                    <p className="text-xs text-secondary-text leading-relaxed">{val.description}</p>
                  </Card>
                </StaggerItem>
              );
            })}
          </Stagger>
        </Container>
      </section>

      {/* Scientific Leadership */}
      <section className="pb-16">
        <Container>
          <SectionHeading
            eyebrow="Advisors"
            title="Scientific Leadership & Advisors"
            description="Meet the experienced scientists and research consultants directing our laboratories and mentoring academic projects."
          />

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {scientificPanel.map((member, i) => (
              <StaggerItem key={i}>
                <Card hoverable className="h-full bg-white border border-border-custom p-6 text-left flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    {/* Icon Avatar */}
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <Users className="w-6 h-6" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="text-lg font-bold text-primary-text">{member.name}</h3>
                      <span className="block text-xs font-semibold text-accent uppercase tracking-wider">{member.role}</span>
                      <span className="block text-[10px] text-secondary-text uppercase tracking-wide">{member.organization}</span>
                    </div>
                    <p className="text-xs text-secondary-text leading-relaxed pt-1">
                      {member.bio}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {member.focus.map((f) => (
                      <Badge key={f} variant="primary" className="text-[9px] px-2 py-0">
                        {f}
                      </Badge>
                    ))}
                  </div>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>
    </div>
  );
}
