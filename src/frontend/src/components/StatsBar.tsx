import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";

const stats = [
  { value: "4+", label: "Projects", icon: "⚡" },
  { value: "7+", label: "Certifications", icon: "🏅" },
  { value: "1", label: "Conference", icon: "🎓" },
  { value: "3+", label: "Internships", icon: "💼" },
];

export default function StatsBar() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section ref={ref} data-ocid="stats.section">
      <div
        style={{
          background:
            "linear-gradient(135deg, oklch(0.14 0.05 245), oklch(0.17 0.045 255))",
          borderTop: "1px solid oklch(0.80 0.17 200 / 0.25)",
          borderBottom: "1px solid oklch(0.80 0.17 200 / 0.25)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="flex flex-col items-center text-center group"
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 text-2xl transition-transform group-hover:scale-110 duration-300"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.80 0.17 200 / 0.15), oklch(0.62 0.22 255 / 0.15))",
                    border: "1px solid oklch(0.80 0.17 200 / 0.35)",
                  }}
                >
                  {stat.icon}
                </div>
                <div
                  className="font-mono text-4xl font-bold mb-1"
                  style={{ color: "oklch(0.80 0.17 200)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-medium text-foreground/60 tracking-wide uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
