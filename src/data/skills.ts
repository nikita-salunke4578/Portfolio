export interface SkillGroup {
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  { title: "Languages", items: ["Java", "Python", "JavaScript", "SQL"] },
  { title: "Frontend", items: ["React", "Next.js", "HTML", "CSS"] },
  {
    title: "Backend",
    items: ["Spring Boot", "REST APIs", "JWT Authentication", "RBAC", "Microservices"],
  },
  { title: "Cloud & Tools", items: ["AWS", "Docker", "Git", "GitHub", "Postman", "Jira"] },
  { title: "Database", items: ["MySQL"] },
  { title: "Core", items: ["Data Structures & Algorithms", "Object Oriented Programming"] },
];

export const achievements = [
  { value: "300+", label: "coding problems solved on LeetCode, GeeksforGeeks and CodeChef" },
  { value: "Rank 2", label: "in Diploma IT, both department and institute, with 93.50%" },
  { value: "30%", label: "faster API responses after MySQL indexing and pagination" },
];
