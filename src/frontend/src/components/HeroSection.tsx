import { Button } from "@/components/ui/button";
import { ChevronDown, Cpu, Download, MapPin } from "lucide-react";
import { motion } from "motion/react";
import type { PersonalInfo } from "../backend.d";

interface HeroSectionProps {
  personalInfo: PersonalInfo;
  careerObjective: string;
}

export default function HeroSection({
  personalInfo,
  careerObjective,
}: HeroSectionProps) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center pt-16"
      data-ocid="hero.section"
    >
      {/* VLSI Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('/assets/generated/vlsi-background.dim_1920x1080.jpg')",
        }}
      />
      {/* Dark overlay with gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.08 0.035 240 / 0.93) 0%, oklch(0.10 0.025 250 / 0.88) 50%, oklch(0.08 0.04 260 / 0.93) 100%)",
        }}
      />
      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
          {/* Left: Profile photo */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="flex-shrink-0"
          >
            <div className="relative">
              {/* Outer glow ring */}
              <div
                className="absolute -inset-3 rounded-2xl opacity-60"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.80 0.17 200 / 0.5), oklch(0.62 0.22 255 / 0.3))",
                  filter: "blur(12px)",
                }}
              />
              <div
                className="relative rounded-2xl overflow-hidden"
                style={{
                  width: 220,
                  height: 290,
                  border: "2px solid oklch(0.80 0.17 200 / 0.7)",
                }}
              >
                {/* Profile initials placeholder */}
                <div
                  className="w-full h-full flex flex-col items-center justify-center"
                  style={{
                    background:
                      "linear-gradient(160deg, oklch(0.18 0.06 240), oklch(0.12 0.04 260))",
                  }}
                >
                  <div
                    className="w-24 h-24 rounded-full flex items-center justify-center mb-4"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.80 0.17 200 / 0.25), oklch(0.62 0.22 255 / 0.25))",
                      border: "2px solid oklch(0.80 0.17 200 / 0.5)",
                    }}
                  >
                    <span
                      className="font-display font-bold text-3xl"
                      style={{ color: "oklch(0.80 0.17 200)" }}
                    >
                      VN
                    </span>
                  </div>
                  <p
                    className="text-xs font-medium"
                    style={{ color: "oklch(0.80 0.17 200 / 0.7)" }}
                  >
                    Visalakshi Nachiappan
                  </p>
                </div>
                {/* Cyan bottom bar */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1"
                  style={{
                    background:
                      "linear-gradient(to right, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
                  }}
                />
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.15 }}
            className="flex-1 space-y-5"
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex items-center gap-2"
            >
              <Cpu
                className="w-4 h-4"
                style={{ color: "oklch(0.80 0.17 200)" }}
              />
              <span
                className="text-sm font-semibold tracking-widest uppercase font-mono"
                style={{ color: "oklch(0.80 0.17 200)" }}
              >
                ECE Student · VLSI Enthusiast
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 }}
              className="font-display text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-foreground"
            >
              {personalInfo.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="font-display italic text-xl md:text-2xl"
              style={{ color: "oklch(0.80 0.17 200)" }}
            >
              &ldquo;Circuits are my canvas. Innovation is my language.&rdquo;
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65 }}
              className="text-foreground/75 text-base leading-relaxed max-w-xl"
            >
              {careerObjective}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.75 }}
              className="flex items-center gap-2 text-sm"
              style={{ color: "oklch(0.60 0.025 230)" }}
            >
              <MapPin className="w-4 h-4" />
              <span>Sholavandan, Madurai, Tamil Nadu</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.85 }}
              className="flex flex-wrap gap-3 pt-2"
            >
              <Button
                asChild
                className="rounded-full font-semibold px-7 gap-2"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
                  color: "oklch(0.08 0.02 240)",
                  border: "none",
                }}
                data-ocid="hero.explore.button"
              >
                <a href="#skills">
                  Explore My Work
                  <ChevronDown className="w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full font-semibold px-7 gap-2 bg-transparent hover:bg-accent/10"
                style={{
                  borderColor: "oklch(0.80 0.17 200 / 0.6)",
                  color: "oklch(0.80 0.17 200)",
                }}
                data-ocid="hero.download_resume.button"
              >
                <a
                  href="/assets/uploads/Visalakshi-nachiappan-resume-1.pdf"
                  download
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ color: "oklch(0.80 0.17 200 / 0.5)" }}
      >
        <ChevronDown className="w-6 h-6 animate-bounce" />
      </motion.div>
    </section>
  );
}
