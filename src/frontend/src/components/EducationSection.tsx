import { Calendar, GraduationCap } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Education } from "../backend.d";

interface EducationSectionProps {
  education: Education[];
}

export default function EducationSection({ education }: EducationSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="education"
      className="section-dark py-20"
      data-ocid="education.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            My Journey
          </p>
          <h2 className="section-heading mb-3">Education</h2>
          <div className="section-heading-line" />
        </motion.div>

        <div className="relative">
          {/* Vertical timeline line */}
          <div
            className="absolute left-6 top-4 bottom-4 w-0.5 hidden md:block"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.80 0.17 200 / 0.6), oklch(0.62 0.22 255 / 0.2))",
            }}
          />

          <div className="space-y-8">
            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                className="relative md:pl-16"
                data-ocid={`education.item.${i + 1}`}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-5 w-4 h-4 rounded-full hidden md:flex items-center justify-center -translate-x-1/2"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
                    boxShadow: "0 0 12px oklch(0.80 0.17 200 / 0.5)",
                  }}
                />

                <div className="card-vlsi rounded-xl p-6 hover:border-accent/40 transition-colors duration-300">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: "oklch(0.80 0.17 200 / 0.12)",
                        border: "1px solid oklch(0.80 0.17 200 / 0.35)",
                      }}
                    >
                      <GraduationCap
                        className="w-5 h-5"
                        style={{ color: "oklch(0.80 0.17 200)" }}
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-base mb-1">
                        {edu.degree}
                      </h3>
                      <p
                        className="text-sm font-medium mb-2"
                        style={{ color: "oklch(0.80 0.17 200)" }}
                      >
                        {edu.institution}
                      </p>
                      <div
                        className="flex items-center gap-1 text-xs font-mono"
                        style={{ color: "oklch(0.60 0.025 230)" }}
                      >
                        <Calendar className="w-3 h-3" />
                        <span>{edu.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
