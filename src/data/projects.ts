export interface Project {
  id: string;
  name: string;
  summary: string;
  points: string[];
  stack: string[];
  // TODO: replace with your real links
  liveUrl: string;
  githubUrl: string;
}

export const projects: Project[] = [
  {
    id: "eazystore",
    name: "EazyStore – AI Powered E-Commerce Platform",
    summary: "A full-stack store where you can shop by voice in three languages.",
    points: [
      "Full-stack e-commerce app with Spring Boot REST APIs, JWT authentication and role-based access control.",
      "Integrated Stripe payments.",
      "Built AI voice shopping with the Web Speech API and Groq LLM, supporting product search in English, Hindi and Marathi.",
    ],
    stack: ["React", "Spring Boot", "Stripe", "Web Speech API", "Groq"],
    liveUrl: "https://eazystore-e-commerce-application.vercel.app/",
    githubUrl: "https://github.com/nikita-salunke4578/Eazystore---E-commerce-Application",
  },
  {
    id: "finix",
    name: "Finix Education Institute – CNC Training Platform",
    summary: "A live site where 1,000+ students check results and visitors send course enquiries.",
    points: [
      "Admin dashboard to manage results, blogs and enquiries.",
      "REST APIs with JWT authentication, role-based access and input validation.",
      "Automated enquiry email notifications using Resend.",
    ],
    stack: ["Next.js", "Node.js", "MySQL", "JWT", "Resend"],
    liveUrl: "https://finixeducationinstitute.com/",
    githubUrl: "https://github.com/nikita-salunke4578/FinixEducationInstitute",
  },
];
