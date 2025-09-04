export interface Contact {
  id: string;
  text: string;
  link: string;
  type:
    | "email"
    | "phone"
    | "location"
    | "linkedin"
    | "website"
    | "git"
    | "other";
  visible: boolean;
}

export interface PersonalInfo {
  name: string;
  title: string;
  contacts: Contact[];
}

export interface Position {
  id: string;
  title: string;
  startDate: string;
  endDate: string | null; // null = still working
  responsibilities: string[];
  isVisible: boolean; // default true
}

export interface Experience {
  id: string;
  company: string;
  location: string;
  employmentType:
    | "fulltime"
    | "parttime"
    | "contract"
    | "freelance"
    | "internship";
  positions: Position[]; // Multiple positions in same company
  isVisible: boolean; // default true
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  duration: string;
  location: string;
  visible: boolean;
}

export interface Skill {
  id: string;
  category: string;
  items: string[];
  visible: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  github?: string;
  duration: string;
  status: "completed" | "in-progress" | "planned";
  createdAt: string;
  updatedAt: string;
  visible: boolean;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
  createdAt: string;
  updatedAt: string;
  visible: boolean;
}

export interface CoverLetter {
  id: string;
  personalInfo: PersonalInfo;
  companyName: string;
  positionTitle: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export interface CV {
  id: string;
  personalInfo: PersonalInfo;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  createdAt: string;
  updatedAt: string;
}

export interface ResumeData {
  id: string;
  coverLetter: CoverLetter | null;
  cv: CV | null;
  createdAt: string;
  updatedAt: string;
}
