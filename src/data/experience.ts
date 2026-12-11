export type ExperienceCategory = "Internship" | "Industry Project";

export interface Experience {
  id: string;
  title: string;
  company: string;
  category: ExperienceCategory;
  location: string;
  period: string;
  points: string[];
  stack: string[];
}

export const experienceFilters: ("All" | ExperienceCategory)[] = [
  "All",
  "Internship",
  "Industry Project",
];

export const experiences: Experience[] = [
  {
    id: "bqarlson",
    title: "Java Full Stack Developer Intern",
    company: "Bqarlson Software Technologies Pvt. Ltd.",
    category: "Internship",
    location: "Patna, India",
    period: "Sep 2026 – Present",
    points: [
      "Developed 20+ secure REST APIs with Java and Spring Boot for the Learnly platform, serving 3 role-based dashboards (super-admin, admin, teacher).",
      "Implemented JWT authentication and role-based access control to restrict features and data by user role.",
      "Reduced API response time by 30% by adding MySQL indexing and pagination on high-traffic endpoints.",
    ],
    stack: ["Java", "Spring Boot", "MySQL", "JWT"],
  },
  {
    id: "faceify",
    title: "Injectable Filler 2D Photoreal Simulation Engine",
    company: "Faceify Labs (sponsored industry project)",
    category: "Industry Project",
    location: "Remote",
    period: "Oct 2026",
    points: [
      "Built and deployed a 2D simulation engine for a real client use case, generating photorealistic filler results (lips, cheeks, jaw) from a single photo.",
      "Used MediaPipe facial landmarks and OpenCV image processing to target facial regions and adjust contours.",
      "Developed a React/TypeScript interface and a Python/FastAPI backend.",
    ],
    stack: ["Python", "FastAPI", "OpenCV", "MediaPipe", "React", "TypeScript"],
  },
];
