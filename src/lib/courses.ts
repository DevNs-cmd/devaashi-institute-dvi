import { getDb } from "./db";
import type { CourseRecord } from "./course-utils";

export type { CourseRecord };
export { formatCourseFee } from "./course-utils";

interface RawCourseRow {
  id: number;
  slug: string;
  title: string;
  short_code: string;
  program_type: "individual" | "diploma";
  category: string;
  level: string;
  duration: string;
  fee_inr: number | null;
  fee_status: "poster_listed" | "verified" | "pending_verification";
  overview: string;
  who_should_join: string;
  prerequisites: string;
  learning_outcomes_json: string;
  practical_assignments_json: string;
  projects_json: string;
  assessment_structure: string;
  certificate_eligibility: string;
  modules_json: string;
  featured: number;
  published: number;
  updated_at: string;
}

function mapCourse(row: RawCourseRow): CourseRecord {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    short_code: row.short_code,
    program_type: row.program_type,
    category: row.category,
    level: row.level,
    duration: row.duration,
    fee_inr: row.fee_inr,
    fee_status: row.fee_status,
    overview: row.overview,
    who_should_join: row.who_should_join,
    prerequisites: row.prerequisites,
    learning_outcomes: JSON.parse(row.learning_outcomes_json || "[]"),
    practical_assignments: JSON.parse(row.practical_assignments_json || "[]"),
    projects: JSON.parse(row.projects_json || "[]"),
    assessment_structure: row.assessment_structure,
    certificate_eligibility: row.certificate_eligibility,
    modules: JSON.parse(row.modules_json || "[]"),
    featured: Boolean(row.featured),
    published: Boolean(row.published),
    updated_at: row.updated_at,
  };
}

export function getAllCourses(includeUnpublished = false): CourseRecord[] {
  const db = getDb();
  const rows = (
    includeUnpublished
      ? db.prepare("SELECT * FROM courses ORDER BY program_type ASC, id ASC").all()
      : db.prepare("SELECT * FROM courses WHERE published = 1 ORDER BY program_type ASC, id ASC").all()
  ) as unknown as RawCourseRow[];
  return rows.map(mapCourse);
}

export function getCourseBySlug(slug: string): CourseRecord | null {
  const db = getDb();
  const row = db.prepare("SELECT * FROM courses WHERE slug = ?").get(slug) as unknown as RawCourseRow | undefined;
  return row ? mapCourse(row) : null;
}

export function getFeaturedCourses(): CourseRecord[] {
  const db = getDb();
  const rows = db
    .prepare("SELECT * FROM courses WHERE published = 1 AND featured = 1 ORDER BY id ASC LIMIT 6")
    .all() as unknown as RawCourseRow[];
  return rows.map(mapCourse);
}


