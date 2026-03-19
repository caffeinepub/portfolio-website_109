import { Award, Building2 } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Certification } from "../backend.d";

interface CertificationsSectionProps {
  certifications: Certification[];
}

const certColors = [
  "oklch(0.80 0.17 200)",
  "oklch(0.75 0.18 260)",
  "oklch(0.78 0.16 170)",
  "oklch(0.80 0.17 200)",
  "oklch(0.78 0.20 310)",
  "oklch(0.80 0.18 30)",
  "oklch(0.75 0.18 260)",
];

export default function CertificationsSection({
  certifications,
}: CertificationsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="certifications"
      className="section-dark-alt py-20"
      data-ocid="certifications.section"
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
            My Credentials
          </p>
          <h2 className="section-heading mb-3">Certifications</h2>
          <div className="section-heading-line" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => {
            const color = certColors[i % certColors.length];
            return (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="group card-vlsi rounded-xl p-5 hover:border-accent/40 transition-all duration-300"
                style={{ borderTop: `3px solid ${color}` }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                data-ocid={`certifications.item.${i + 1}`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{
                      background: `${color.replace(")", " / 0.15)")}`,
                      border: `1px solid ${color.replace(")", " / 0.35)")}`,
                    }}
                  >
                    <Award className="w-5 h-5" style={{ color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground text-sm mb-1 leading-snug">
                      {cert.name}
                    </h3>
                    <div
                      className="flex items-center gap-1 text-xs"
                      style={{ color: "oklch(0.60 0.025 230)" }}
                    >
                      <Building2 className="w-3 h-3 flex-shrink-0" />
                      <span className="truncate">{cert.issuer}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
