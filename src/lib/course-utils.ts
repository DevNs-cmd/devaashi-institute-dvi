import type { CourseModule } from "@/data/courses-seed";

export interface CourseRecord {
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
  learning_outcomes: string[];
  practical_assignments: string[];
  projects: string[];
  assessment_structure: string;
  certificate_eligibility: string;
  modules: CourseModule[];
  featured: boolean;
  published: boolean;
  updated_at: string;
}

export function formatCourseFee(course: Pick<CourseRecord, "fee_inr" | "fee_status">): {
  label: string;
  badge: string;
} {
  if (course.fee_inr === null || course.fee_status === "pending_verification") {
    return { label: "Fee: Pending Verification", badge: "Admin Verification Pending" };
  }
  const formatted = `₹${course.fee_inr.toLocaleString("en-IN")}`;
  if (course.fee_status === "verified") {
    return { label: formatted, badge: "Verified Fee" };
  }
  return { label: formatted, badge: "Poster-Listed Fee" };
}
