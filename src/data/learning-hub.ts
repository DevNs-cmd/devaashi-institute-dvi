import { WEB_DEV_TOPICS } from "./hub/web-dev";
import { PROGRAMMING_TOPICS } from "./hub/programming";
import { DATABASE_ANALYTICS_TOPICS } from "./hub/database-analytics";
import { OFFICE_ACCOUNTING_GRAPHICS_TOPICS } from "./hub/office-accounting-graphics";

export interface HubQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HubTopic {
  id: string;
  subjectId: string;
  chapter: string;
  title: string;
  intro: string;
  access: "public" | "enrolled";
  w3schoolsUrl?: string;
  objectives: string[];
  explanation: string[];
  terminology: { term: string; definition: string }[];
  steps: string[];
  codeExample?: {
    language: "html" | "css" | "javascript" | "python" | "c" | "cpp" | "java" | "sql";
    code: string;
    outputPreview?: string;
  };
  exercises: string[];
  quiz: HubQuizQuestion[];
  miniAssignment: string;
  relatedTopicIds: string[];
}

export interface HubSubject {
  id: string;
  name: string;
  category: string;
  description: string;
  accentColor: string;
  topicsList: string[];
}

export const HUB_SUBJECTS: HubSubject[] = [
  {
    id: "web-dev",
    name: "Web Development",
    category: "Frontend & UI",
    description: "HTML5, CSS3, Responsive Web Design, CSS Grid, JavaScript, DOM, Forms, React, and Website Projects.",
    accentColor: "#4B16A8",
    topicsList: ["HTML", "HTML5", "CSS", "CSS3", "Responsive Web Design", "CSS Grid", "JavaScript", "DOM", "Forms", "React", "Website Projects"],
  },
  {
    id: "programming",
    name: "Programming",
    category: "Core Computer Science",
    description: "C, C++, Java, Python, Variables, Operators, Conditions, Loops, Functions, Arrays, Pointers, and OOP.",
    accentColor: "#321078",
    topicsList: ["C", "C++", "Java", "Python", "Variables", "Operators", "Conditions", "Loops", "Functions", "Arrays", "OOP"],
  },
  {
    id: "database",
    name: "Database",
    category: "Data & Queries",
    description: "SQL, Oracle SQL, MySQL, Database Fundamentals, Tables, Queries, Joins, and Relationships.",
    accentColor: "#4B16A8",
    topicsList: ["SQL", "Oracle SQL", "MySQL", "Database Fundamentals", "Tables", "Queries", "Joins", "Relationships"],
  },
  {
    id: "data-analytics",
    name: "Data Analytics & AI",
    category: "Analytics, ML & BI",
    description: "Advanced Excel, Data Cleaning, Pivot Tables, SQL for Analysis, Python, NumPy, Pandas, TensorFlow, Data Visualization, Power BI.",
    accentColor: "#321078",
    topicsList: ["Advanced Excel", "Data Cleaning", "Pivot Tables", "SQL for Analysis", "Python", "NumPy", "Pandas", "TensorFlow", "Data Visualization", "Power BI"],
  },
  {
    id: "office",
    name: "Office Productivity",
    category: "Workplace Essentials",
    description: "MS Word, MS Excel, MS PowerPoint, and MS Access for everyday business and academic productivity.",
    accentColor: "#4B16A8",
    topicsList: ["MS Word", "MS Excel", "MS PowerPoint", "MS Access"],
  },
  {
    id: "accounting",
    name: "Accounting",
    category: "Finance & GST",
    description: "Accounting Fundamentals, Tally Prime, GST Basics, Voucher Entries, Ledgers, and Financial Reports.",
    accentColor: "#321078",
    topicsList: ["Accounting Fundamentals", "Tally Prime", "GST Basics", "Voucher Entries", "Ledgers", "Reports"],
  },
  {
    id: "graphics",
    name: "Graphic Designing",
    category: "Creative & Print",
    description: "CorelDRAW, Adobe Photoshop, Adobe Illustrator, and Adobe InDesign for print and digital media.",
    accentColor: "#4B16A8",
    topicsList: ["CorelDRAW", "Adobe Photoshop", "Adobe Illustrator", "Adobe InDesign"],
  },
];

export const HUB_TOPICS: HubTopic[] = [
  ...WEB_DEV_TOPICS,
  ...PROGRAMMING_TOPICS,
  ...DATABASE_ANALYTICS_TOPICS,
  ...OFFICE_ACCOUNTING_GRAPHICS_TOPICS,
];

export function getTopicsBySubject(subjectId: string): HubTopic[] {
  return HUB_TOPICS.filter((t) => t.subjectId === subjectId);
}

export function getTopicById(topicId: string): HubTopic | undefined {
  return HUB_TOPICS.find((t) => t.id === topicId);
}
