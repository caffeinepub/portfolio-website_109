import { Globe, Star, Users } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Conference } from "../backend.d";

interface ConferencesSectionProps {
  conferences: Conference[];
}

export default function ConferencesSection({
  conferences,
}: ConferencesSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="conferences"
      className="section-dark py-20"
      data-ocid="conferences.section"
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
            Academic Exposure
          </p>
          <h2 className="section-heading mb-3">Conference</h2>
          <div className="section-heading-line" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {conferences.map((conf, i) => (
            <motion.div
              key={conf.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card-vlsi rounded-xl p-6 hover:border-accent/40 transition-all duration-300 group"
              style={{
                borderLeft: "3px solid oklch(0.80 0.17 200)",
              }}
              data-ocid={`conferences.item.${i + 1}`}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, oklch(0.80 0.17 200 / 0.2), oklch(0.62 0.22 255 / 0.2))",
                    border: "1px solid oklch(0.80 0.17 200 / 0.4)",
                  }}
                >
                  <Globe
                    className="w-6 h-6"
                    style={{ color: "oklch(0.80 0.17 200)" }}
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-foreground text-xl">
                      {conf.name}
                    </h3>
                    <Star
                      className="w-4 h-4"
                      style={{ color: "oklch(0.80 0.17 200)" }}
                      fill="currentColor"
                    />
                  </div>
                  <p
                    className="text-sm font-medium mb-1"
                    style={{ color: "oklch(0.80 0.17 200)" }}
                  >
                    International Conference on Smart Communication Networks
                  </p>
                  <div
                    className="flex items-center gap-4 text-xs"
                    style={{ color: "oklch(0.60 0.025 230)" }}
                  >
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {conf.role}
                    </span>
                    <span>Year: 2025</span>
                  </div>
                </div>
              </div>

              {/* Additional context */}
              <div
                className="mt-4 pt-4 text-xs leading-relaxed"
                style={{
                  borderTop: "1px solid oklch(0.22 0.04 240)",
                  color: "oklch(0.60 0.025 230)",
                }}
              >
                Attended ICSCN 2025 as a delegate, gaining exposure to the
                latest research in smart communication, networking technologies,
                and IoT-driven systems — directly aligned with VLSI and embedded
                systems career aspirations.
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
