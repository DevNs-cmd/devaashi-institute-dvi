import { WEB_DEV_TOPICS } from "./hub/web-dev";
import { PROGRAMMING_TOPICS } from "./hub/programming";
import { DATABASE_ANALYTICS_TOPICS } from "./hub/database-analytics";
import { OFFICE_ACCOUNTING_GRAPHICS_TOPICS } from "./hub/office-accounting-graphics";

export type TutorialLevel =
  | "Level 1: Beginner"
  | "Level 2: Intermediate"
  | "Level 3: Advanced";

export interface HubQuizQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface HubTopic {
  id: string;
  subjectId: string;
  languageName: string;
  level: TutorialLevel;
  chapter: string;
  title: string;
  intro: string;
  access: "public" | "enrolled";
  objectives: string[];
  explanation: string[];
  terminology: { term: string; definition: string }[];
  steps: string[];
  commonMistakes?: string[];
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
    description: "Level-by-level mastery of HTML5, CSS3, JavaScript, and React.",
    accentColor: "#4B16A8",
    topicsList: ["HTML5", "CSS3", "JavaScript", "React"],
  },
  {
    id: "programming",
    name: "Programming",
    category: "Core Computer Science",
    description: "Level-by-level mastery of C, C++, Java, and Python.",
    accentColor: "#321078",
    topicsList: ["C", "C++", "Java", "Python"],
  },
  {
    id: "database",
    name: "Database",
    category: "Data & Queries",
    description: "Level-by-level mastery of SQL, Oracle SQL, and MySQL.",
    accentColor: "#4B16A8",
    topicsList: ["SQL", "Joins", "Views & Transactions"],
  },
  {
    id: "data-analytics",
    name: "Data Analytics & AI",
    category: "Analytics, ML & BI",
    description: "Level-by-level mastery of NumPy, Pandas, TensorFlow, and Visualization.",
    accentColor: "#321078",
    topicsList: ["NumPy", "Pandas", "TensorFlow", "Power BI & Charts"],
  },
  {
    id: "office",
    name: "Office Productivity",
    category: "Workplace Essentials",
    description: "MS Word, MS Excel, MS PowerPoint, and MS Access.",
    accentColor: "#4B16A8",
    topicsList: ["MS Word", "MS Excel", "MS PowerPoint", "MS Access"],
  },
  {
    id: "accounting",
    name: "Accounting",
    category: "Finance & GST",
    description: "Accounting Fundamentals, Tally Prime, GST Basics, and Financial Reports.",
    accentColor: "#321078",
    topicsList: ["Accounting Fundamentals", "Tally Prime", "GST Basics"],
  },
  {
    id: "graphics",
    name: "Graphic Designing",
    category: "Creative & Print",
    description: "CorelDRAW, Adobe Photoshop, Adobe Illustrator, and Adobe InDesign.",
    accentColor: "#4B16A8",
    topicsList: ["CorelDRAW", "Photoshop", "Illustrator", "InDesign"],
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
