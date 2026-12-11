export interface Education {
  id: string;
  degree: string;
  school: string;
  years: string;
  score: string;
}

export const education: Education[] = [
  {
    id: "btech",
    degree: "B.Tech, Information Technology",
    school: "Vishwakarma Institute of Technology, Pune",
    years: "2024 – 2027",
    score: "CGPA 8.97",
  },
  {
    id: "diploma",
    degree: "Diploma in Information Technology",
    school: "Government Polytechnic, Awasari",
    years: "2021 – 2024",
    score: "93.50%",
  },
  {
    id: "ssc",
    degree: "Secondary School Certificate (SSC)",
    school: "Pirangut English School, Pirangut",
    years: "2021",
    score: "93.60%",
  },
];
