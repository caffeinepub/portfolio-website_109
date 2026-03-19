import CertificationsSection from "../components/CertificationsSection";
import ConferencesSection from "../components/ConferencesSection";
import ContactSection from "../components/ContactSection";
import EducationSection from "../components/EducationSection";
import FooterSection from "../components/FooterSection";
import HeroSection from "../components/HeroSection";
import LanguagesSection from "../components/LanguagesSection";
import NavBar from "../components/NavBar";
import ProjectsSection from "../components/ProjectsSection";
import SkillsSection from "../components/SkillsSection";
import StatsBar from "../components/StatsBar";
import { usePortfolio } from "../hooks/useQueries";

export default function Portfolio() {
  const { data: portfolio, isLoading } = usePortfolio();

  if (isLoading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center bg-background"
        data-ocid="portfolio.loading_state"
        style={{
          backgroundImage:
            "url('/assets/generated/vlsi-background.dim_1920x1080.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-background/85" />
        <div className="relative z-10 text-center space-y-4">
          <div className="w-16 h-16 rounded-full border-2 border-accent border-t-transparent animate-spin mx-auto" />
          <p className="text-muted-foreground font-medium">
            Loading portfolio...
          </p>
        </div>
      </div>
    );
  }

  if (!portfolio) return null;

  return (
    <div className="min-h-screen bg-background">
      <NavBar personalInfo={portfolio.personalInfo} />
      <HeroSection
        personalInfo={portfolio.personalInfo}
        careerObjective={portfolio.careerObjective}
      />
      <StatsBar />
      <SkillsSection skills={portfolio.skills} />
      <ProjectsSection projects={portfolio.projects} />
      <EducationSection education={portfolio.education} />
      <CertificationsSection certifications={portfolio.certifications} />
      <ConferencesSection conferences={portfolio.conferences} />
      <LanguagesSection />
      <ContactSection personalInfo={portfolio.personalInfo} />
      <FooterSection personalInfo={portfolio.personalInfo} />
    </div>
  );
}
