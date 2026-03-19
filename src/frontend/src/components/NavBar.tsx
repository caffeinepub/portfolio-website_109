import { Button } from "@/components/ui/button";
import { Download, Menu, X } from "lucide-react";
import { useState } from "react";
import type { PersonalInfo } from "../backend.d";

interface NavBarProps {
  personalInfo: PersonalInfo;
}

const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Conference", href: "#conferences" },
  { label: "Contact", href: "#contact" },
];

export default function NavBar({ personalInfo }: NavBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background:
          "linear-gradient(to right, oklch(0.10 0.035 240 / 0.95), oklch(0.12 0.03 245 / 0.95))",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid oklch(0.80 0.17 200 / 0.2)",
      }}
      data-ocid="nav.panel"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a
            href="#hero"
            className="font-mono text-accent font-bold text-lg tracking-widest hover:opacity-80 transition-opacity flex items-center gap-2"
            data-ocid="nav.link"
          >
            <span style={{ color: "oklch(0.80 0.17 200)" }}>&lt;</span>
            <span className="text-foreground">
              {personalInfo.name
                .split(" ")
                .map((n) => n[0])
                .join("")}
            </span>
            <span style={{ color: "oklch(0.80 0.17 200)" }}>/&gt;</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-foreground/70 hover:text-accent text-sm font-medium px-3 py-1.5 rounded-md hover:bg-accent/10 transition-all"
                data-ocid="nav.link"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Resume button */}
          <div className="hidden md:flex items-center">
            <Button
              asChild
              size="sm"
              className="rounded-full gap-2 font-semibold text-accent-foreground"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
                border: "none",
              }}
              data-ocid="nav.download_resume.button"
            >
              <a
                href="/assets/uploads/Visalakshi-nachiappan-resume-1.pdf"
                download
              >
                <Download className="w-4 h-4" />
                Resume
              </a>
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden text-foreground p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden px-4 py-3 space-y-1"
          style={{
            background: "oklch(0.12 0.03 245 / 0.98)",
            borderTop: "1px solid oklch(0.80 0.17 200 / 0.2)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block text-foreground/80 hover:text-accent text-sm font-medium px-3 py-2 rounded-md hover:bg-accent/10 transition-all"
              data-ocid="nav.link"
            >
              {link.label}
            </a>
          ))}
          <Button
            asChild
            size="sm"
            className="w-full mt-2 rounded-full gap-2 font-semibold"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.80 0.17 200), oklch(0.62 0.22 255))",
              border: "none",
              color: "oklch(0.08 0.02 240)",
            }}
            data-ocid="nav.mobile_download.button"
          >
            <a
              href="/assets/uploads/Visalakshi-nachiappan-resume-1.pdf"
              download
            >
              <Download className="w-4 h-4" />
              Download Resume
            </a>
          </Button>
        </div>
      )}
    </nav>
  );
}
