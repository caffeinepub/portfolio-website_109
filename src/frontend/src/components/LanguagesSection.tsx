import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const languages = [
  {
    name: "English",
    proficiency: "Proficient",
    skills: ["L", "S", "R", "W"],
    level: 90,
    color: "oklch(0.80 0.17 200)",
  },
  {
    name: "Hindi",
    proficiency: "Moderate",
    skills: ["L", "S", "R", "W"],
    level: 60,
    color: "oklch(0.75 0.18 260)",
  },
  {
    name: "German",
    proficiency: "Basic",
    skills: ["L", "R", "W"],
    level: 25,
    color: "oklch(0.78 0.16 170)",
  },
];

export default function LanguagesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="languages"
      className="section-dark py-20"
      data-ocid="languages.section"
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
            Communication
          </p>
          <h2 className="section-heading mb-3">Languages</h2>
          <div className="section-heading-line" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {languages.map((lang, i) => (
            <motion.div
              key={lang.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="card-vlsi rounded-xl p-6 hover:border-accent/40 transition-all duration-300"
              data-ocid={`languages.item.${i + 1}`}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-foreground text-xl">
                  {lang.name}
                </h3>
                <span
                  className="text-xs font-mono px-3 py-1 rounded-full"
                  style={{
                    color: lang.color,
                    background: `${lang.color.replace(")", " / 0.12)")}`,
                    border: `1px solid ${lang.color.replace(")", " / 0.3)")}`,
                  }}
                >
                  {lang.proficiency}
                </span>
              </div>

              {/* Progress bar */}
              <div
                className="w-full rounded-full h-2 mb-4 overflow-hidden"
                style={{ background: "oklch(0.22 0.04 240)" }}
              >
                <motion.div
                  className="h-2 rounded-full"
                  style={{
                    background: `linear-gradient(to right, ${lang.color}, ${lang.color.replace(")", " / 0.6)")})`,
                  }}
                  initial={{ width: 0 }}
                  animate={inView ? { width: `${lang.level}%` } : { width: 0 }}
                  transition={{
                    duration: 1,
                    delay: 0.3 + i * 0.1,
                    ease: "easeOut",
                  }}
                />
              </div>

              {/* Skill badges */}
              <div className="flex gap-2 flex-wrap">
                {["L", "S", "R", "W"].map((skill) => {
                  const active = lang.skills.includes(skill);
                  return (
                    <span
                      key={skill}
                      className="w-8 h-8 flex items-center justify-center rounded-lg text-xs font-mono font-bold"
                      style={{
                        background: active
                          ? `${lang.color.replace(")", " / 0.18)")}`
                          : "oklch(0.18 0.03 240)",
                        border: active
                          ? `1px solid ${lang.color.replace(")", " / 0.4)")}`
                          : "1px solid oklch(0.22 0.04 240)",
                        color: active ? lang.color : "oklch(0.35 0.025 230)",
                      }}
                      title={
                        skill === "L"
                          ? "Listening"
                          : skill === "S"
                            ? "Speaking"
                            : skill === "R"
                              ? "Reading"
                              : "Writing"
                      }
                    >
                      {skill}
                    </span>
                  );
                })}
              </div>
              <p
                className="text-xs mt-2"
                style={{ color: "oklch(0.45 0.02 230)" }}
              >
                L=Listening · S=Speaking · R=Reading · W=Writing
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
