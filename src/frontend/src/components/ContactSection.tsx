import { Button } from "@/components/ui/button";
import { Download, Linkedin, Mail } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { PersonalInfo } from "../backend.d";

interface ContactSectionProps {
  personalInfo: PersonalInfo;
}

export default function ContactSection({ personalInfo }: ContactSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="contact"
      className="section-dark-alt py-20"
      data-ocid="contact.section"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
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
            Let's Connect
          </p>
          <h2 className="section-heading mb-3">Contact</h2>
          <div className="section-heading-line mx-auto" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-foreground/60 text-base mb-10 max-w-xl mx-auto leading-relaxed"
        >
          I'm actively looking for opportunities in VLSI design, embedded
          systems, and full-stack development. Let's build something amazing
          together.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 max-w-xl mx-auto"
        >
          {/* Email */}
          <a
            href={`mailto:${personalInfo.email}`}
            className="card-vlsi rounded-xl p-5 flex items-center gap-4 hover:border-accent/50 transition-all duration-300 group text-left"
            data-ocid="contact.email.button"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "oklch(0.80 0.17 200 / 0.12)",
                border: "1px solid oklch(0.80 0.17 200 / 0.35)",
              }}
            >
              <Mail
                className="w-5 h-5"
                style={{ color: "oklch(0.80 0.17 200)" }}
              />
            </div>
            <div>
              <p
                className="text-xs font-mono uppercase tracking-wider mb-0.5"
                style={{ color: "oklch(0.60 0.025 230)" }}
              >
                Email
              </p>
              <p
                className="text-sm font-medium group-hover:text-accent transition-colors truncate"
                style={{ color: "oklch(0.94 0.015 220)" }}
              >
                {personalInfo.email}
              </p>
            </div>
          </a>

          {/* LinkedIn */}
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="card-vlsi rounded-xl p-5 flex items-center gap-4 hover:border-accent/50 transition-all duration-300 group text-left"
            data-ocid="contact.linkedin.button"
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: "oklch(0.62 0.22 255 / 0.12)",
                border: "1px solid oklch(0.62 0.22 255 / 0.35)",
              }}
            >
              <Linkedin
                className="w-5 h-5"
                style={{ color: "oklch(0.62 0.22 255)" }}
              />
            </div>
            <div>
              <p
                className="text-xs font-mono uppercase tracking-wider mb-0.5"
                style={{ color: "oklch(0.60 0.025 230)" }}
              >
                LinkedIn
              </p>
              <p
                className="text-sm font-medium group-hover:text-accent transition-colors"
                style={{ color: "oklch(0.94 0.015 220)" }}
              >
                Visalakshi N
              </p>
            </div>
          </a>
        </motion.div>

        {/* Download Resume CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          <Button
            asChild
            size="lg"
            className="rounded-full px-10 font-bold gap-2 text-base"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
              color: "oklch(0.08 0.02 240)",
              border: "none",
              boxShadow: "0 0 30px oklch(0.80 0.17 200 / 0.4)",
            }}
            data-ocid="contact.download_resume.button"
          >
            <a
              href="/assets/uploads/Visalakshi-nachiappan-resume-1.pdf"
              download
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
