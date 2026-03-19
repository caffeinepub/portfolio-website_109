import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Certification {
    name: string;
    issuer: string;
}
export interface Conference {
    name: string;
    role: string;
}
export interface Skill {
    name: string;
    level: string;
}
export interface Education {
    institution: string;
    year: string;
    degree: string;
}
export interface Portfolio {
    conferences: Array<Conference>;
    projects: Array<Project>;
    education: Array<Education>;
    careerObjective: string;
    certifications: Array<Certification>;
    personalInfo: PersonalInfo;
    skills: Array<Skill>;
}
export interface PersonalInfo {
    linkedin: string;
    name: string;
    email: string;
    phone: string;
}
export interface Project {
    title: string;
    description: string;
    technologies: Array<string>;
}
export interface backendInterface {
    getCareerObjective(): Promise<string>;
    getCertifications(): Promise<Array<Certification>>;
    getConferences(): Promise<Array<Conference>>;
    getEducation(): Promise<Array<Education>>;
    getPersonalInfo(): Promise<PersonalInfo>;
    getPortfolio(): Promise<Portfolio>;
    getProjects(): Promise<Array<Project>>;
    getSkills(): Promise<Array<Skill>>;
}
