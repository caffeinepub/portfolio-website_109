import { useQuery } from "@tanstack/react-query";
import type { Portfolio } from "../backend.d";
import { useActor } from "./useActor";

export function usePortfolio() {
  const { actor, isFetching } = useActor();
  return useQuery<Portfolio>({
    queryKey: ["portfolio"],
    queryFn: async () => {
      if (!actor) return hardcodedPortfolio;
      try {
        return await actor.getPortfolio();
      } catch {
        return hardcodedPortfolio;
      }
    },
    enabled: !isFetching,
  });
}

const hardcodedPortfolio: Portfolio = {
  personalInfo: {
    name: "Visalakshi Nachiappan",
    email: "visalaskhin63@gmail.com",
    phone: "+91 80723 13500",
    linkedin: "https://www.linkedin.com/in/visalakshi-n",
  },
  careerObjective:
    "Aspiring VLSI Engineer and ECE undergraduate with hands-on experience in Full Stack Development, IoT, and Data Analytics. I aim to build a career in chip design and intelligent systems, bridging the gap between hardware and software.",
  skills: [
    { name: "VLSI Design", level: "Intermediate" },
    { name: "Full Stack Development", level: "Advanced" },
    { name: "Data Analytics", level: "Intermediate" },
    { name: "SQL", level: "Proficient" },
    { name: "IoT & Embedded Systems", level: "Intermediate" },
    { name: "AI & Machine Learning", level: "Intermediate" },
  ],
  projects: [
    {
      title: "Line Follower Robot",
      description:
        "Built an autonomous line-following robot using Arduino with cloud integration for real-time efficiency monitoring and navigation control.",
      technologies: ["Arduino", "Cloud", "Sensors", "Embedded C"],
    },
    {
      title: "Data Analytics for Consultancy",
      description:
        "Working on a real-time data analytics project for a Chennai-based company, visualizing data through cloud with AI integration for predictive insights.",
      technologies: ["Python", "Cloud", "AI", "Data Visualization"],
    },
    {
      title: "Intelligence Automated Living",
      description:
        "Developed a smart home system featuring biometric lock, camera module, and multiple sensors for detecting unusual activity and automating home security.",
      technologies: ["IoT", "Biometrics", "Camera Module", "Sensors"],
    },
    {
      title: "Thaiyal Aari Thozhan",
      description:
        "Building an E-Commerce platform for traditional tailor and aari embroidery, combining cultural craft with modern web technology.",
      technologies: ["Full Stack", "E-Commerce", "React", "Node.js"],
    },
  ],
  education: [
    {
      institution: "Velammal College of Engineering and Technology, Madurai",
      degree: "B.E. Electronics and Communication Engineering",
      year: "2023 – 2027 | Currently 3rd Year",
    },
    {
      institution:
        "Keren Matric Higher Secondary School, Checkanurani, Madurai",
      degree: "Higher Secondary Certificate (12th Standard)",
      year: "2023",
    },
  ],
  certifications: [
    {
      name: "Workshop on IoT with Robotics",
      issuer: "IIT Madras, Chennai",
    },
    {
      name: "Empowering IoT Workshop",
      issuer: "2-Day Workshop",
    },
    {
      name: "Pre-Conference Workshop",
      issuer: "DST-SERB",
    },
    {
      name: "Data Analytics Masterclass",
      issuer: "Kasshiv Infotech, Chennai",
    },
    {
      name: "AI and ML Masterclass",
      issuer: "NoviTech (30 Days)",
    },
    {
      name: "In-Plant Training",
      issuer: "KKNPP (15 Days)",
    },
    {
      name: "Internship",
      issuer: "Recessar Private Limited (15 Days)",
    },
  ],
  conferences: [
    {
      name: "ICSCN 2025",
      role: "Delegate / Participant",
    },
  ],
};
