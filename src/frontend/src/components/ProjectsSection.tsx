import { Badge } from "@/components/ui/badge";
import { Clock, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef } from "react";
import type { Project } from "../backend.d";

const projectMeta: Record<
  string,
  { duration: string; status: string; gradient: string }
> = {
  "Line Follower Robot": {
    duration: "15 days",
    status: "Completed",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  "Data Analytics for Consultancy": {
    duration: "Ongoing",
    status: "In Progress",
    gradient: "from-purple-500/20 to-cyan-500/20",
  },
  "Intelligence Automated Living": {
    duration: "20 days",
    status: "Completed",
    gradient: "from-green-500/20 to-teal-500/20",
  },
  "Thaiyal Aari Thozhan": {
    duration: "In Progress",
    status: "In Progress",
    gradient: "from-orange-500/20 to-pink-500/20",
  },
};

interface ProjectsSectionProps {
  projects: Project[];
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      className="section-dark-alt py-20"
      data-ocid="projects.section"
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
            What I Built
          </p>
          <h2 className="section-heading mb-3">Projects</h2>
          <div className="section-heading-line" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => {
            const meta = projectMeta[project.title] ?? {
              duration: "—",
              status: "Completed",
              gradient: "from-cyan-500/20 to-blue-500/20",
            };
            const isInProgress = meta.status === "In Progress";
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group card-vlsi rounded-xl overflow-hidden hover:border-accent/40 transition-all duration-300"
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                data-ocid={`projects.item.${i + 1}`}
              >
                {/* Card header gradient bar */}
                <div
                  className="h-1.5 w-full"
                  style={{
                    background:
                      "linear-gradient(to right, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
                  }}
                />
                <div className="p-6">
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <h3 className="font-semibold text-foreground text-lg leading-snug">
                      {project.title}
                    </h3>
                    <ExternalLink
                      className="w-4 h-4 flex-shrink-0 mt-1 opacity-0 group-hover:opacity-60 transition-opacity"
                      style={{ color: "oklch(0.80 0.17 200)" }}
                    />
                  </div>

                  <div className="flex items-center gap-3 mb-4">
                    <span
                      className="flex items-center gap-1 text-xs font-mono"
                      style={{ color: "oklch(0.60 0.025 230)" }}
                    >
                      <Clock className="w-3 h-3" />
                      {meta.duration}
                    </span>
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        background: isInProgress
                          ? "oklch(0.75 0.18 80 / 0.15)"
                          : "oklch(0.75 0.18 170 / 0.15)",
                        color: isInProgress
                          ? "oklch(0.80 0.18 80)"
                          : "oklch(0.75 0.18 170)",
                        border: isInProgress
                          ? "1px solid oklch(0.80 0.18 80 / 0.3)"
                          : "1px solid oklch(0.75 0.18 170 / 0.3)",
                      }}
                    >
                      {meta.status}
                    </span>
                  </div>

                  <p className="text-foreground/60 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs font-mono"
                        style={{
                          background: "oklch(0.80 0.17 200 / 0.1)",
                          color: "oklch(0.80 0.17 200)",
                          border: "1px solid oklch(0.80 0.17 200 / 0.25)",
                        }}
                      >
                        {tech}
                      </Badge>
                    ))}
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
