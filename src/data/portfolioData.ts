export interface NavLink {
  label: string;
  href: string;
}

export interface RoleBadge {
  label: string;
  category: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  description: string;
  highlights: string[];
  stack: string[];
  metric: string;
  accentGradient: string;
  iconName: "brain" | "scan" | "graduation" | "shopping" | "globe";
  liveUrl?: string;
  githubUrl: string;
}

export interface TimelineItem {
  id: string;
  type: "Experience" | "Education";
  title: string;
  organization: string;
  location: string;
  period: string;
  badge: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  iconName: "server" | "layout" | "database" | "wrench";
  span: string;
  skills: string[];
}

export const navLinks: NavLink[] = [
  { label: "About", href: "#hero" },
  { label: "Projects", href: "#projects" },
  { label: "Journey", href: "#timeline" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const profileData = {
  name: "Nikita Salunke",
  firstName: "Nikita",
  headline: "Full-Stack & Backend Software Developer",
  subheadline: "Graduating Software Engineer",
  availability: "Open to Full-Time Software Engineering Roles",
  bio: "Graduating B.Tech Information Technology engineer architecting resilient backend systems, computer-vision services and full-stack web applications with Java, Spring Boot, Python, FastAPI, and React/Next.js.",
  location: "Pune, Maharashtra, India",
  email: "nikitasalunke960@gmail.com",
  phone: "+91 8600735186",
  photo: "/images/nikita.jpeg",
  resumeUrl: "/Nikita-Salunke.pdf",
  github: "https://github.com/nikita-salunke4578",
  linkedin: "https://www.linkedin.com/in/nikita-salunke-63ab11253/",
  roleBadges: [
    { label: "Java 21 & Spring Boot", category: "Backend" },
    { label: "Python & FastAPI", category: "AI / CV" },
    { label: "React & Next.js", category: "Frontend" },
    { label: "MySQL & PostgreSQL", category: "Data" },
  ] as RoleBadge[],
  stats: [
    { value: "300+", label: "DSA Problems Solved" },
    { value: "8.97", label: "B.Tech CGPA" },
    { value: "30%", label: "API Latency Reduction" },
    { value: "4+", label: "Production & CV Systems" },
  ],
};

export const projectsData: ProjectItem[] = [
  {
    id: "injectable-filler-sim",
    title: "Injectable Filler 2D Photoreal Simulation Engine",
    subtitle: "Computer-Vision Facial Augmentation Simulator",
    category: "Computer Vision",
    description:
      "Computer-vision facial augmentation simulator (lip, cheek, jaw) built with Python, FastAPI, OpenCV, MediaPipe face mesh landmarks, Radial Basis Function (RBF) warping, and LAB relighting.",
    highlights: [
      "Detects 468+ high-precision facial landmarks via MediaPipe Face Mesh",
      "Applies smooth anatomical volume shifts using RBF(Radial Basis Function) spatial warping",
      "Preserves skin texture & natural shading ",
    ],
    stack: ["Python", "FastAPI", "OpenCV", "MediaPipe", "RBF Warping", "React"],
    metric: "Sub-second 2D Photoreal Render",
    accentGradient: "from-[#ECF3F0] via-[#F3F8F6] to-[#DDEBE5]",
    iconName: "scan",
    githubUrl: "https://github.com/nikita-salunke4578/Injectable-Filler-2D-Photoreal-Simulation-Engine",
  },
  {
    id: "learnly-goodluck",
    title: "Learnly Education Platform",
    subtitle: "Enterprise Education Management Backend",
    category: "Enterprise Backend",
    description:
      "Enterprise education management backend built with Java 21, Spring Boot, Hibernate/JPA, and MySQL featuring role-based workflows for Super-Admin, Admin, and Teacher dashboards.",
    highlights: [
      "Engineered 20+ secure REST APIs with strict JWT & RBAC enforcement",
      "Multi-tenant hierarchical workflows for Super-Admin, Admin & Teacher roles",
      "Cut API response latency by 30% using MySQL indexing and pagination",
    ],
    stack: ["Java 21", "Spring Boot", "Hibernate/JPA", "MySQL", "JWT", "RBAC"],
    metric: "30% Faster API Responses",
    accentGradient: "from-[#F2F4EC] via-[#F7F8F3] to-[#E5EAD8]",
    iconName: "graduation",
    githubUrl: "https://github.com/nikita-salunke4578",
  },
  {
    id: "eazystore",
    title: "EazyStore",
    subtitle: "Full-Stack E-Commerce & Voice Shopping",
    category: "Full-Stack Commerce",
    description:
      "AI Powered full-stack e-commerce web application built with React, Spring Boot, MySQL, JWT role-based authentication, and Stripe payment integration.",
    highlights: [
      "End-to-end checkout & webhook fulfillment powered by Stripe",
      "Stateless JWT authentication with separate Customer & Admin portals",
      "Multilingual voice product search (English, Hindi, Marathi) via Groq LLM",
    ],
    stack: ["React", "Spring Boot", "MySQL", "JWT", "Stripe", "Groq LLM"],
    metric: "3-Language Voice Search",
    accentGradient: "from-[#EFF4ED] via-[#F6F9F5] to-[#E1EBDD]",
    iconName: "shopping",
    liveUrl: "https://eazystore-e-commerce-application.vercel.app/",
    githubUrl: "https://github.com/nikita-salunke4578/Eazystore---E-commerce-Application",
  },
  {
    id: "finix-education",
    title: "FINIX Education Institute Platform",
    subtitle: "Live Training Portal & Student Results Hub",
    category: "Production Web App",
    description:
      "Full-stack training portal (finixeducationinstitute.com) built with React, Node.js, MySQL, JWT auth, and automated email notifications.",
    highlights: [
      "Serves 1,000+ students checking exam results & course schedules",
      "Protected admin console for publishing results, blogs & enquiries",
      "Automated enquiry confirmation & alert emails via Resend",
    ],
    stack: ["React", "Node.js", "MySQL", "JWT Auth", "Resend"],
    metric: "1,000+ Active Students",
    accentGradient: "from-[#EEF3EE] via-[#F5F8F5] to-[#DFE9DF]",
    iconName: "globe",
    liveUrl: "https://finixeducationinstitute.com",
    githubUrl: "https://github.com/nikita-salunke4578/FinixEducationInstitute",
  },
];

export const timelineData: TimelineItem[] = [
  {
    id: "bqarlson",
    type: "Experience",
    title: "Java Full Stack Developer Intern",
    organization: "Bqarlson Software Technologies Pvt. Ltd.",
    location: "Patna, India",
    period: "Sep 2026 – Present",
    badge: "Internship",
    summary:
      "Developed secure REST APIs and role-based access control for the Learnly platform using Java, Spring Boot, and MySQL.",
    highlights: [
      "Developed 20+ secure REST APIs with Java and Spring Boot for the Learnly platform, serving 3 role-based dashboards (super-admin, admin, teacher).",
      "Implemented JWT authentication and role-based access control to restrict features and data by user role.",
      "Reduced API response time by 30% by adding MySQL indexing and pagination on high-traffic endpoints.",
    ],
    tags: ["Java", "Spring Boot", "MySQL", "JWT"],
  },
  {
    id: "faceify",
    type: "Experience",
    title: "Injectable Filler 2D Photoreal Simulation Engine",
    organization: "Faceify Labs (sponsored industry project)",
    location: "Remote",
    period: "Oct 2026",
    badge: "Industry Project",
    summary:
      "Built and deployed a 2D computer-vision simulation engine generating photorealistic facial filler results from a single photo.",
    highlights: [
      "Built and deployed a 2D simulation engine for a real client use case, generating photorealistic filler results (lips, cheeks, jaw) from a single photo.",
      "Used MediaPipe facial landmarks and OpenCV image processing to target facial regions and adjust contours.",
      "Developed a React/TypeScript interface and a Python/FastAPI backend.",
    ],
    tags: ["Python", "FastAPI", "OpenCV", "MediaPipe", "React", "TypeScript"],
  },
  {
    id: "btech",
    type: "Education",
    title: "B.Tech, Information Technology",
    organization: "Vishwakarma Institute of Technology, Pune",
    location: "Pune, Maharashtra",
    period: "2024 – 2027",
    badge: "CGPA 8.97",
    summary:
      "Core Computer & IT coursework in Design & Analysis of Algorithms (DAA), Database Management Systems (DBMS), Java, Operating Systems (OS), and Computer Networks (CN).",
    highlights: [
      "Core subjects: DAA, DBMS, Java, Operating Systems (OS), and Computer Networks (CN).",
      "Solved 300+ coding problems on LeetCode, GeeksforGeeks and CodeChef.",
    ],
    tags: ["DAA", "DBMS", "Java", "OS", "CN"],
  },
  {
    id: "diploma",
    type: "Education",
    title: "Diploma in Information Technology",
    organization: "Government Polytechnic, Awasari",
    location: "Pune, Maharashtra",
    period: "2021 – 2024",
    badge: "93.50%",
    summary:
      "Graduated with 93.50% and secured Rank 2 in both the IT department and the institute.",
    highlights: [
      "Secured Rank 2 in Diploma IT, both department and institute, with 93.50%.",
      "Built foundational full-stack and database applications in Java and SQL.",
    ],
    tags: ["Java", "OOP", "SQL", "Web Fundamentals"],
  },
  {
    id: "ssc",
    type: "Education",
    title: "Secondary School Certificate (SSC)",
    organization: "Pirangut English School, Pirangut",
    location: "Pune, Maharashtra",
    period: "2021",
    badge: "93.60%",
    summary: "Completed Secondary School Certificate with 93.60% aggregate.",
    highlights: ["Achieved 93.60% in Secondary School Certificate (SSC)."],
    tags: ["Mathematics", "Science"],
  },
];

export const skillsBentoData: SkillCategory[] = [
  {
    id: "backend",
    title: "Backend & Systems",
    subtitle: "Scalable APIs, auth and AI/CV inference services",
    iconName: "server",
    span: "md:col-span-2 lg:col-span-7",
    skills: [
      "Java",
      "Data Structure",
      "Spring Boot",
      "Python",
      "FastAPI",
      "Node.js",
      "Hibernate / JPA",
      "REST APIs & RBAC",
      "JWT & OAuth2",
    ],
  },
  {
    id: "frontend",
    title: "Frontend & UI",
    subtitle: "Fluid, accessible, component-driven interfaces",
    iconName: "layout",
    span: "md:col-span-2 lg:col-span-5",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "databases",
    title: "Databases & Data",
    subtitle: "Relational modeling, indexing, and query tuning",
    iconName: "database",
    span: "md:col-span-1 lg:col-span-5",
    skills: ["MySQL", "PostgreSQL", "Schema Design"],
  },
  {
    id: "devops",
    title: "DevOps & Tools",
    subtitle: "Containers, cloud hosting, and developer workflow",
    iconName: "wrench",
    span: "md:col-span-1 lg:col-span-7",
    skills: ["Docker", "Github", "AWS", "Vercel", "Postman", "Jira"],
  },
];
