import { NextResponse } from "next/server";
import { getCourseBySlug } from "@/lib/courses";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";

export async function GET(_req: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const course = getCourseBySlug(slug);
  if (!course) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }
  return NextResponse.json({ course });
}

export async function PATCH(req: Request, context: { params: Promise<{ slug: string }> }) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "instructor")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  const { slug } = await context.params;
  const existing = getCourseBySlug(slug);
  if (!existing) {
    return NextResponse.json({ error: "Course not found." }, { status: 404 });
  }

  try {
    const body = await req.json();
    const db = getDb();
    db.prepare(`
      UPDATE courses SET
        title = ?,
        duration = ?,
        fee_inr = ?,
        fee_status = ?,
        category = ?,
        level = ?,
        overview = ?,
        modules_json = ?,
        featured = ?,
        published = ?,
        updated_at = datetime('now')
      WHERE slug = ?
    `).run(
      body.title !== undefined ? String(body.title) : existing.title,
      body.duration !== undefined ? String(body.duration) : existing.duration,
      body.fee_inr !== undefined
        ? body.fee_inr === null || body.fee_inr === ""
          ? null
          : Number(body.fee_inr)
        : existing.fee_inr,
      body.fee_status !== undefined ? String(body.fee_status) : existing.fee_status,
      body.category !== undefined ? String(body.category) : existing.category,
      body.level !== undefined ? String(body.level) : existing.level,
      body.overview !== undefined ? String(body.overview) : existing.overview,
      body.modules !== undefined ? JSON.stringify(body.modules) : JSON.stringify(existing.modules),
      body.featured !== undefined ? (body.featured ? 1 : 0) : existing.featured ? 1 : 0,
      body.published !== undefined ? (body.published ? 1 : 0) : existing.published ? 1 : 0,
      slug
    );
    return NextResponse.json({ ok: true, course: getCourseBySlug(slug) });
  } catch (err) {
    console.error("Update course error:", err);
    return NextResponse.json({ error: "Failed to update course." }, { status: 500 });
  }
}
