import { Linkedin, Mail, Phone } from "lucide-react";
import type { PersonalInfo } from "../backend.d";

interface FooterSectionProps {
  personalInfo: PersonalInfo;
}

const quickLinks = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function FooterSection({ personalInfo }: FooterSectionProps) {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer
      className="relative"
      style={{
        background:
          "linear-gradient(to bottom, oklch(0.10 0.03 240), oklch(0.07 0.025 245))",
        borderTop: "1px solid oklch(0.80 0.17 200 / 0.2)",
      }}
      data-ocid="footer.section"
    >
      {/* Top glow line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.80 0.17 200 / 0.6), transparent)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Reference */}
          <div>
            <h3
              className="font-mono text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "oklch(0.80 0.17 200)" }}
            >
              Reference
            </h3>
            <div
              className="p-4 rounded-xl"
              style={{
                background: "oklch(0.13 0.03 240)",
                border: "1px solid oklch(0.22 0.04 240)",
              }}
            >
              <p className="font-semibold text-foreground text-sm mb-1">
                Dr. P. Karthikeyan
              </p>
              <p
                className="text-xs mb-3"
                style={{ color: "oklch(0.60 0.025 230)" }}
              >
                Professor, Velammal College of Engineering and Technology,
                Madurai
              </p>
              <div
                className="space-y-1 text-xs"
                style={{ color: "oklch(0.55 0.025 230)" }}
              >
                <div className="flex items-center gap-2">
                  <Phone className="w-3 h-3 flex-shrink-0" />
                  <span>8072313500</span>
                </div>
                <div className="flex items-center gap-2">
                  <Mail className="w-3 h-3 flex-shrink-0" />
                  <span>pkn.vcet.ac.in</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-mono text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "oklch(0.80 0.17 200)" }}
            >
              Quick Links
            </h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm transition-colors flex items-center gap-2 group"
                    style={{ color: "oklch(0.60 0.025 230)" }}
                    data-ocid="footer.link"
                  >
                    <span
                      className="w-1 h-1 rounded-full group-hover:w-3 transition-all duration-300"
                      style={{ background: "oklch(0.80 0.17 200)" }}
                    />
                    <span className="group-hover:text-accent transition-colors">
                      {link.label}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Declaration */}
          <div>
            <h3
              className="font-mono text-xs uppercase tracking-widest font-semibold mb-4"
              style={{ color: "oklch(0.80 0.17 200)" }}
            >
              Connect
            </h3>
            <div className="flex gap-3 mb-6">
              <a
                href={`mailto:${personalInfo.email}`}
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{
                  background: "oklch(0.80 0.17 200 / 0.12)",
                  border: "1px solid oklch(0.80 0.17 200 / 0.3)",
                  color: "oklch(0.80 0.17 200)",
                }}
                aria-label="Email"
                data-ocid="footer.email.button"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                style={{
                  background: "oklch(0.62 0.22 255 / 0.12)",
                  border: "1px solid oklch(0.62 0.22 255 / 0.3)",
                  color: "oklch(0.62 0.22 255)",
                }}
                aria-label="LinkedIn"
                data-ocid="footer.linkedin.button"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
            <p
              className="text-xs italic leading-relaxed"
              style={{ color: "oklch(0.45 0.02 230)" }}
            >
              "I hereby declare that the above particulars are true to the best
              of my knowledge."
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="mt-10 pt-6 text-center text-xs"
          style={{
            borderTop: "1px solid oklch(0.22 0.04 240)",
            color: "oklch(0.45 0.02 230)",
          }}
        >
          © {year}. Built with ❤️ using{" "}
          <a
            href={utmLink}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-accent transition-colors"
            style={{ color: "oklch(0.55 0.025 230)" }}
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
