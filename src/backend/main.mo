import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Order "mo:core/Order";

actor {
  type Skill = {
    name : Text;
    level : Text;
  };

  type Project = {
    title : Text;
    description : Text;
    technologies : [Text];
  };

  type Education = {
    institution : Text;
    degree : Text;
    year : Text;
  };

  type Certification = {
    name : Text;
    issuer : Text;
  };

  type Conference = {
    name : Text;
    role : Text;
  };

  type PersonalInfo = {
    name : Text;
    email : Text;
    phone : Text;
    linkedin : Text;
  };

  type Portfolio = {
    personalInfo : PersonalInfo;
    careerObjective : Text;
    skills : [Skill];
    projects : [Project];
    education : [Education];
    certifications : [Certification];
    conferences : [Conference];
  };

  module Portfolio {
    public func compare(portfolio1 : Portfolio, portfolio2 : Portfolio) : Order.Order {
      Text.compare(portfolio1.personalInfo.name, portfolio2.personalInfo.name);
    };
  };

  let portfolio : Portfolio = {
    personalInfo = {
      name = "Visalakshi Nachiappan";
      email = "visalakshin2003@gmail.com";
      phone = "8925440789";
      linkedin = "linkedin.com/in/visalakshinachiappan";
    };
    careerObjective = "To obtain a challenging position as an Electronics and Communication Engineering student, where I can apply my technical and leadership skills to contribute to the growth of a reputable organization.";
    skills = [
      { name = "Solidworks"; level = "Beginner" },
      { name = "C"; level = "Intermediate" },
      { name = "VLSI"; level = "Beginner" },
      { name = "Adaptive Reasoning"; level = "Advanced" },
      { name = "Communication"; level = "Advanced" },
    ];
    projects = [
      {
        title = "Hyperloop";
        description = "Developed a working prototype of a Hyperloop system.";
        technologies = ["Mechanical Design", "Electronics"];
      },
      {
        title = "Pathology";
        description = "Worked on a pathology analysis project.";
        technologies = ["Data Analysis"];
      },
      {
        title = "Smart Medical Industry Poltography";
        description = "Developed a smart system for medical industry.";
        technologies = ["IoT", "Embedded Systems"];
      },
      {
        title = "Sensor Theory";
        description = "Studied and implemented various sensor technologies.";
        technologies = ["Electronics"];
      },
    ];
    education = [
      {
        institution = "Kumaraguru College of Technology";
        degree = "B.E. Electronics and Communication Engineering";
        year = "2021 - Present";
      },
      {
        institution = "Boaz Public School";
        degree = "Standard 12";
        year = "2020";
      },
      {
        institution = "Boaz Public School";
        degree = "Standard 10";
        year = "2018";
      },
    ];
    certifications = [
      {
        name = "Solid Edge";
        issuer = "Siemens";
      },
      {
        name = "Machine Learning";
        issuer = "Vellore Institute of Technology";
      },
      {
        name = "Professional Etiquette";
        issuer = "NPTEL";
      },
      {
        name = "Verilog HDL";
        issuer = "NPTEL";
      },
      {
        name = "Discrete Mathematics";
        issuer = "NPTEL";
      },
      {
        name = "Java";
        issuer = "NPTEL";
      },
      {
        name = "Matlab";
        issuer = "Kumaraguru College of Technology";
      },
    ];
    conferences = [
      {
        name = "Smart India Hackathon '22";
        role = "Contestant";
      },
      {
        name = "National Conference on Micro & Nano Fabrication Techniques (MANFADAPT '22)";
        role = "Attendee";
      },
      {
        name = "AI & IoT in Pathology";
        role = "Attendee";
      },
    ];
  };

  public query ({ caller }) func getPortfolio() : async Portfolio {
    portfolio;
  };

  public query ({ caller }) func getPersonalInfo() : async PersonalInfo {
    portfolio.personalInfo;
  };

  public query ({ caller }) func getCareerObjective() : async Text {
    portfolio.careerObjective;
  };

  public query ({ caller }) func getSkills() : async [Skill] {
    portfolio.skills;
  };

  public query ({ caller }) func getProjects() : async [Project] {
    portfolio.projects;
  };

  public query ({ caller }) func getEducation() : async [Education] {
    portfolio.education;
  };

  public query ({ caller }) func getCertifications() : async [Certification] {
    portfolio.certifications;
  };

  public query ({ caller }) func getConferences() : async [Conference] {
    portfolio.conferences;
  };
};
