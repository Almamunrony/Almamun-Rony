export interface ProjectItem {
  id: string;
  title: string;
  category: 'Excel' | 'Power BI' | 'SQL' | 'Business Analytics';
  role: string;
  period?: string;
  shortDescription: string;
  businessProblem: string;
  datasetInfo: {
    size?: string;
    fields?: string[];
    sourceOrType?: string;
    tables?: string[];
  };
  dataPreparation: string[];
  toolsUsed: string[];
  keyAnalysis: string[];
  daxOrSqlHighlights?: {
    title: string;
    code: string;
    explanation: string;
  }[];
  keyInsights: string[];
  businessValue: string[];
  skillsDemonstrated: string[];
  links: {
    github?: string;
    liveDemo?: string;
    driveLink?: string;
    sheetLink?: string;
  };
  metrics?: {
    label: string;
    value: string;
    detail?: string;
  }[];
}

export interface ExperienceItem {
  title: string;
  organization: string;
  projectOrDivision?: string;
  duration: string;
  isCurrent?: boolean;
  type: 'Technical Support & Data' | 'Business Operations & Management';
  responsibilities: string[];
  dataAnalystConnection: string;
  toolsAndMethods: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location?: string;
  period?: string;
  details?: string;
  certificateId?: string;
  verificationScore?: {
    assignment: string;
    liveTest: string;
  };
  instructors?: string;
  link?: string;
}

export interface SkillCategory {
  category: string;
  iconName: string;
  description: string;
  skills: {
    name: string;
    highlight?: boolean;
    description?: string;
  }[];
}

export interface ContactInfo {
  name: string;
  title: string;
  avatarUrl?: string;
  location: string;
  phone: string;
  email: string;
  linkedinUrl: string;
  portfolioUrl: string;
  githubUrl?: string;
}
