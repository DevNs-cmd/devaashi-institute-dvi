import { getDb } from "./db";

export interface PartnerRecord {
  id: number;
  slug: string;
  name: string;
  logo_url: string;
  website: string;
  designation: string;
  description: string;
  published: boolean;
  show_on_homepage: boolean;
  page_content: { capabilities?: string[] };
}

export interface OpportunityRecord {
  id: number;
  partner_id: number;
  partner_name: string;
  slug: string;
  title: string;
  department: string;
  category_group: "Technology" | "Business and Creative";
  short_description: string;
  required_skills: string[];
  eligibility: string;
  duration: string;
  work_mode: "Remote" | "Hybrid" | "On-site";
  stipend_label: "Paid" | "Unpaid" | "Performance-based" | "To be announced";
  openings_count: number | null;
  deadline: string;
  status: string;
  external_apply_url: string;
  published: boolean;
}

export interface IndustryProjectRecord {
  id: number;
  slug: string;
  title: string;
  project_type: string;
  description: string;
  technologies: string[];
  learning_objectives: string[];
  image_url: string;
  contributors: string;
  mentor_name: string;
  completion_date: string;
  demo_url: string;
}

export function getPrimaryPartner(): PartnerRecord | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM partners WHERE published = 1 ORDER BY id ASC LIMIT 1").get() as
    | {
        id: number;
        slug: string;
        name: string;
        logo_url: string;
        website: string;
        designation: string;
        description: string;
        published: number;
        show_on_homepage: number;
        page_content_json: string;
      }
    | undefined;
  if (!row) return null;
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    logo_url: row.logo_url,
    website: row.website,
    designation: row.designation,
    description: row.description,
    published: Boolean(row.published),
    show_on_homepage: Boolean(row.show_on_homepage),
    page_content: JSON.parse(row.page_content_json || "{}"),
  };
}

export function getInternshipOpportunities(includeUnpublished = false): OpportunityRecord[] {
  const db = getDb();
  const sql = includeUnpublished
    ? `SELECT o.*, p.name as partner_name FROM internship_opportunities o JOIN partners p ON o.partner_id = p.id ORDER BY o.published DESC, o.category_group ASC, o.id ASC`
    : `SELECT o.*, p.name as partner_name FROM internship_opportunities o JOIN partners p ON o.partner_id = p.id WHERE o.published = 1 ORDER BY o.id ASC`;
  const rows = db.prepare(sql).all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    partner_id: Number(r.partner_id),
    partner_name: String(r.partner_name),
    slug: String(r.slug),
    title: String(r.title),
    department: String(r.department),
    category_group: r.category_group as "Technology" | "Business and Creative",
    short_description: String(r.short_description),
    required_skills: JSON.parse(String(r.required_skills_json || "[]")),
    eligibility: String(r.eligibility),
    duration: String(r.duration),
    work_mode: r.work_mode as OpportunityRecord["work_mode"],
    stipend_label: r.stipend_label as OpportunityRecord["stipend_label"],
    openings_count: r.openings_count !== null && r.openings_count !== undefined ? Number(r.openings_count) : null,
    deadline: String(r.deadline || ""),
    status: String(r.status),
    external_apply_url: String(r.external_apply_url || ""),
    published: Boolean(r.published),
  }));
}

export function getIndustryProjects(): IndustryProjectRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM industry_projects WHERE published = 1 ORDER BY id DESC")
    .all() as Record<string, unknown>[];
  return rows.map((r) => ({
    id: Number(r.id),
    slug: String(r.slug),
    title: String(r.title),
    project_type: String(r.project_type),
    description: String(r.description),
    technologies: JSON.parse(String(r.technologies_json || "[]")),
    learning_objectives: JSON.parse(String(r.learning_objectives_json || "[]")),
    image_url: String(r.image_url || "/images/campus/lab-1.jpeg"),
    contributors: String(r.contributors || ""),
    mentor_name: String(r.mentor_name || ""),
    completion_date: String(r.completion_date || ""),
    demo_url: String(r.demo_url || ""),
  }));
}
