import { NextResponse } from "next/server";
import { getAllCourses } from "@/lib/courses";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const includeAll = searchParams.get("all") === "1";
  const user = includeAll ? await getCurrentUser() : null;
  const allowUnpublished = Boolean(includeAll && (user?.role === "admin" || user?.role === "instructor"));
  const courses = getAllCourses(allowUnpublished);
  return NextResponse.json({ courses });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const slug = String(body.slug || body.title || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");
    if (!slug || !body.title || !body.duration) {
      return NextResponse.json({ error: "Title, slug, and duration are required." }, { status: 400 });
    }

    const db = getDb();
    db.prepare(`
      INSERT INTO courses (
        slug, title, short_code, program_type, category, level, duration,
        fee_inr, fee_status, overview, who_should_join, prerequisites,
        learning_outcomes_json, practical_assignments_json, projects_json,
        assessment_structure, certificate_eligibility, modules_json, featured, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      slug,
      String(body.title),
      String(body.short_code || "DVI").toUpperCase(),
      body.program_type === "diploma" ? "diploma" : "individual",
      String(body.category || "Computer Fundamentals"),
      String(body.level || "Beginner"),
      String(body.duration),
      body.fee_inr !== null && body.fee_inr !== "" && body.fee_inr !== undefined ? Number(body.fee_inr) : null,
      String(body.fee_status || "pending_verification"),
      String(body.overview || "Course overview pending update."),
      String(body.who_should_join || "Students and job aspirants."),
      String(body.prerequisites || "Basic computer familiarity."),
      JSON.stringify(body.learning_outcomes || []),
      JSON.stringify(body.practical_assignments || []),
      JSON.stringify(body.projects || []),
      String(body.assessment_structure || "Practical + Theory + Project"),
      String(body.certificate_eligibility || "75% attendance and passing final evaluation."),
      JSON.stringify(body.modules || []),
      body.featured ? 1 : 0,
      body.published === false ? 0 : 1
    );

    return NextResponse.json({ ok: true, slug }, { status: 201 });
  } catch (err) {
    console.error("Create course error:", err);
    return NextResponse.json({ error: "Could not create course." }, { status: 500 });
  }
}
