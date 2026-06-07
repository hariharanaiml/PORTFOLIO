import {
  Award,
  BookOpen,
  Brain,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Trophy,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface SocialLink {
  label: string;
  href: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  score: string;
  coursework: string[];
}

export interface SkillGroup {
  title: string;
  icon: LucideIcon;
  skills: { name: string; level: number }[];
}

export interface Project {
  title: string;
  year?: string;
  description: string;
  technologies: string[];
  features: string[];
  challenges: string;
  github?: string;
  demo?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  details: string[];
}

export interface Highlight {
  title: string;
  description: string;
  icon: LucideIcon;
}

export const profile = {
  name: "Hariharan R",
  title: "B.E CSE (AI & ML) Student | Full-Stack Developer | ML Enthusiast",
  shortTitle: "AI/ML Student Developer",
  email: "rhari1603@gmail.com",
  phone: "+91 95140 77747",
  location: "Tamil Nadu, India",
  resumePath: "/Hariharan-R-Resume.pdf",
  summary:
    "Computer Science student specializing in Artificial Intelligence and Machine Learning, with practical experience in machine learning models, full-stack web applications, REST APIs, and database-backed product workflows.",
  objective:
    "I am focused on building intelligent, useful software that combines machine learning, data analysis, and modern web engineering. My current work spans prediction systems, MERN applications, and applied problem solving through coding platforms.",
  intro:
    "I enjoy turning raw data and product ideas into clean, working systems. I am currently pursuing B.E CSE (AI & ML) at Sri Eshwar College of Engineering while strengthening my foundations in Python, Java, full-stack development, databases, and machine learning.",
};

export const socials: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/Balario7" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bala-gugan-s-276846333/",
  },
  { label: "Email", href: "mailto:rhari1603@gmail.com" },
  { label: "LeetCode", href: "https://leetcode.com/u/_Karthik_03_/" },
];

export const education: EducationItem[] = [
  {
    degree: "B.E Computer Science and Engineering (AI & ML)",
    institution: "Sri Eshwar College of Engineering",
    period: "2024 - 2028",
    score: "CGPA: 7.1",
    coursework: [
      "Machine Learning",
      "Data Structures",
      "Database Management",
      "Web Development",
      "Data Science Foundations",
    ],
  },
  {
    degree: "Higher Secondary Certificate",
    institution: "Bala Matric Hr. Sec. School",
    period: "2023 - 2024",
    score: "85%",
    coursework: ["Mathematics", "Computer Science", "Physics"],
  },
  {
    degree: "Secondary School Leaving Certificate",
    institution: "Bala Matric Hr. Sec. School",
    period: "2021 - 2022",
    score: "80.7%",
    coursework: ["Science", "Mathematics", "Computer Fundamentals"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: [
      { name: "Python", level: 86 },
      { name: "Java", level: 72 },
      { name: "C", level: 70 },
    ],
  },
  {
    title: "Web Technologies",
    icon: BriefcaseBusiness,
    skills: [
      { name: "React.js", level: 82 },
      { name: "Node.js", level: 78 },
      { name: "Express.js", level: 76 },
      { name: "HTML/CSS", level: 88 },
    ],
  },
  {
    title: "Machine Learning",
    icon: Brain,
    skills: [
      { name: "Scikit-Learn", level: 80 },
      { name: "Random Forest", level: 78 },
      { name: "Regression Models", level: 76 },
      { name: "Model Evaluation", level: 74 },
    ],
  },
  {
    title: "Data Science",
    icon: BookOpen,
    skills: [
      { name: "Pandas", level: 84 },
      { name: "NumPy", level: 80 },
      { name: "Matplotlib", level: 76 },
      { name: "Seaborn", level: 74 },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB", level: 78 },
      { name: "MySQL", level: 72 },
      { name: "PostgreSQL", level: 68 },
    ],
  },
  {
    title: "Tools & Technologies",
    icon: Wrench,
    skills: [
      { name: "Git/GitHub", level: 80 },
      { name: "Vercel", level: 72 },
      { name: "Render", level: 68 },
      { name: "Figma/Canva", level: 74 },
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Employee Salary Prediction",
    description:
      "A salary prediction system built with Python and machine learning techniques to estimate employee salaries from user-provided inputs.",
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-Learn",
      "Matplotlib",
      "Seaborn",
    ],
    features: [
      "Data preprocessing and feature engineering pipeline",
      "Regression model training and evaluation",
      "Interactive prediction workflow for salary estimates",
      "MAE, MSE, RMSE, and R2 based performance analysis",
    ],
    challenges:
      "Focused on cleaning inconsistent feature values, selecting meaningful predictors, and comparing error metrics to understand model reliability.",
    github: "https://github.com/Balario7",
  },
  {
    title: "Crop Yield Prediction System",
    year: "2026",
    description:
      "Machine learning model that predicts suitable crops and crop yield from agricultural parameters including NPK values, rainfall, temperature, humidity, and pH.",
    technologies: [
      "Python",
      "Scikit-Learn",
      "Pandas",
      "NumPy",
      "Random Forest",
      "Joblib",
      "Kaggle Dataset",
    ],
    features: [
      "Label encoding and dataset preprocessing",
      "Random Forest model with cross-validation",
      "Serialized models for fast prediction",
      "Training and testing accuracy evaluation",
    ],
    challenges:
      "Balanced multiple agricultural input signals while keeping predictions fast enough for practical deployment.",
    github: "https://github.com/Balario7",
  },
  {
    title: "Local Service Booking Application",
    description:
      "A full-stack service booking platform that connects customers with local service providers through secure booking and account workflows.",
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST APIs",
      "Authentication",
    ],
    features: [
      "Customer and service provider workflows",
      "Authentication, registration, and secure login",
      "Service management and booking APIs",
      "Responsive interface backed by MongoDB data storage",
    ],
    challenges:
      "Designed the end-to-end data flow across frontend screens, backend routes, authentication, and booking state management.",
    github: "https://github.com/Balario7",
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Full Stack Intern",
    organization: "EDUCENTRO PVT. LTD.",
    period: "Dec 2025",
    details: [
      "Completed structured MERN stack internship training through hands-on full-stack application development.",
      "Assisted in developing REST APIs, authentication systems, and MongoDB database schemas.",
      "Gained exposure to debugging, deployment, Git workflows, Vercel, and Render.",
    ],
  },
];

export const achievements: Highlight[] = [
  {
    title: "AXIOS Technical Fest Participant",
    description:
      "Participated in AXIOS, an inter-collegiate technical fest hosted by PSG College of Technology in 2025.",
    icon: Trophy,
  },
  {
    title: "LeetCode Practice",
    description: "Solved 25+ problems with a listed global rank of 3,455,204.",
    icon: Code2,
  },
  {
    title: "SkillRack Practice",
    description:
      "Solved 400+ problems, building speed and consistency in programming fundamentals.",
    icon: Award,
  },
];

export const certifications = [
  {
    title: "Certifications in Progress",
    provider: "AI, ML, and full-stack development learning path",
    description:
      "No completed certification details were listed in the resume PDF. This section is ready for verified certificates as they are added.",
    verification: "",
  },
];

export const mlShowcase = {
  models: ["Random Forest", "Regression Algorithms", "Cross-Validation"],
  datasets: ["Kaggle agricultural dataset", "Structured employee salary data"],
  technologies: [
    "Python",
    "Pandas",
    "NumPy",
    "Scikit-Learn",
    "Matplotlib",
    "Seaborn",
    "Joblib",
  ],
  interests: [
    "Applied machine learning",
    "Predictive analytics",
    "Agricultural intelligence",
    "Data preprocessing",
    "Model deployment",
  ],
};

export const contactCards = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: "Phone", value: profile.phone, href: "tel:+919514077747", icon: Phone },
  { label: "Location", value: profile.location, href: "#contact", icon: MapPin },
  { label: "Education", value: "B.E CSE (AI & ML)", href: "#education", icon: GraduationCap },
];
