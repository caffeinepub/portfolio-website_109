import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Skill } from "../backend.d";

const skillDetails: Record<
  string,
  { description: string; icon: string; color: string }
> = {
  "VLSI Design": {
    description:
      "Passionate about digital circuit design, logic synthesis, and semiconductor chip architecture. Focused on building expertise in EDA tools and HDL programming for future VLSI roles.",
    icon: "🔬",
    color: "oklch(0.80 0.17 200)",
  },
  "Full Stack Development": {
    description:
      "Capable of designing complete websites and web applications from front-end UI to back-end logic. Experienced through internship at IIT Madras, Chennai.",
    icon: "💻",
    color: "oklch(0.75 0.18 260)",
  },
  "Data Analytics": {
    description:
      "Skilled in using data to gain insights and improve business decisions. Hands-on experience with real-time analytics projects using cloud and AI integration.",
    icon: "📊",
    color: "oklch(0.78 0.16 170)",
  },
  SQL: {
    description:
      "Proficient in structured query language for database management, data retrieval, and optimization of complex queries for production workloads.",
    icon: "🗄️",
    color: "oklch(0.80 0.17 60)",
  },
  "IoT & Embedded Systems": {
    description:
      "Experience with Arduino-based projects including autonomous navigation (Line Follower Robot) and smart home systems with sensor integration and cloud connectivity.",
    icon: "🤖",
    color: "oklch(0.78 0.18 30)",
  },
  "AI & Machine Learning": {
    description:
      "Completed 30-day masterclass in AI and ML. Actively integrating AI into ongoing real-world data analytics projects for predictive insights and automation.",
    icon: "🧠",
    color: "oklch(0.75 0.20 310)",
  },
};

interface SkillsSectionProps {
  skills: Skill[];
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      className="section-dark py-20"
      data-ocid="skills.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          ref={ref}
          className="mb-12"
        >
          <p
            className="text-sm font-mono font-semibold uppercase tracking-widest mb-2"
            style={{ color: "oklch(0.80 0.17 200)" }}
          >
            What I Know
          </p>
          <h2 className="section-heading mb-3">Technical Skills</h2>
          <div className="section-heading-line" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill, i) => {
            const detail = skillDetails[skill.name] ?? {
              description: "Core technical skill with practical application.",
              icon: "⚙️",
              color: "oklch(0.80 0.17 200)",
            };
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative card-vlsi rounded-xl p-6 hover:border-accent/50 transition-all duration-300 cursor-default"
                style={{
                  borderLeft: `3px solid ${detail.color}`,
                }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${detail.color.replace(")", " / 0.05)")} , transparent)`,
                  }}
                />
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                      style={{
                        background: `${detail.color.replace(")", " / 0.15)")}`,
                        border: `1px solid ${detail.color.replace(")", " / 0.4)")}`,
                      }}
                    >
                      {detail.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-base">
                        {skill.name}
                      </h3>
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded-full"
                        style={{
                          color: detail.color,
                          background: `${detail.color.replace(")", " / 0.12)")}`,
                          border: `1px solid ${detail.color.replace(")", " / 0.3)")}`,
                        }}
                      >
                        {skill.level}
                      </span>
                    </div>
                  </div>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    {detail.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
