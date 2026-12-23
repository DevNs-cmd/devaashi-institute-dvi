import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import { getInternshipOpportunities } from "@/lib/partnership";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "1";
  const user = all ? await getCurrentUser() : null;
  const allowAll = Boolean(all && (user?.role === "admin" || user?.role === "partner_rep"));
  return NextResponse.json({ opportunities: getInternshipOpportunities(allowAll) });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "partner_rep")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const title = String(body.title || "").trim();
    const department = String(body.department || "Engineering").trim();
    const categoryGroup =
      body.category_group === "Business and Creative" ? "Business and Creative" : "Technology";
    const slug =
      String(body.slug || title)
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    if (!title) {
      return NextResponse.json({ error: "Title is required." }, { status: 400 });
    }

    const db = getDb();
    const partner = db.prepare("SELECT id FROM partners ORDER BY id ASC LIMIT 1").get() as
      | { id: number }
      | undefined;
    if (!partner) {
      return NextResponse.json({ error: "No partner configured." }, { status: 400 });
    }

    db.prepare(`
      INSERT INTO internship_opportunities (
        partner_id, slug, title, department, category_group, short_description,
        required_skills_json, eligibility, duration, work_mode, stipend_label,
        openings_count, deadline, status, external_apply_url, published
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(
      partner.id,
      slug,
      title,
      department,
      categoryGroup,
      String(body.short_description || ""),
      JSON.stringify(body.required_skills || []),
      String(body.eligibility || "Devaashi Institute students and eligible learners"),
      String(body.duration || "To be announced"),
      String(body.work_mode || "Hybrid"),
      String(body.stipend_label || "To be announced"),
      body.openings_count ? Number(body.openings_count) : null,
      String(body.deadline || ""),
      String(body.status || "Open"),
      String(body.external_apply_url || ""),
      body.published ? 1 : 0
    );

    return NextResponse.json({ ok: true, slug }, { status: 201 });
  } catch (err) {
    console.error("Create opportunity error:", err);
    return NextResponse.json({ error: "Could not create opportunity." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "partner_rep")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const id = Number(body.id);
    if (!id) return NextResponse.json({ error: "Opportunity id required." }, { status: 400 });

    const db = getDb();
    db.prepare(`
      UPDATE internship_opportunities SET
        duration = COALESCE(?, duration),
        work_mode = COALESCE(?, work_mode),
        stipend_label = COALESCE(?, stipend_label),
        eligibility = COALESCE(?, eligibility),
        deadline = COALESCE(?, deadline),
        openings_count = ?,
        status = COALESCE(?, status),
        external_apply_url = COALESCE(?, external_apply_url),
        published = COALESCE(?, published)
      WHERE id = ?
    `).run(
      body.duration ?? null,
      body.work_mode ?? null,
      body.stipend_label ?? null,
      body.eligibility ?? null,
      body.deadline ?? null,
      body.openings_count !== undefined && body.openings_count !== "" && body.openings_count !== null
        ? Number(body.openings_count)
        : null,
      body.status ?? null,
      body.external_apply_url ?? null,
      body.published !== undefined ? (body.published ? 1 : 0) : null,
      id
    );

    db.prepare(
      "INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, details) VALUES (?, ?, 'update_opportunity', 'internship_opportunity', ?, ?)"
    ).run(user.id, user.role, String(id), `published=${body.published}`);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update opportunity error:", err);
    return NextResponse.json({ error: "Failed to update opportunity." }, { status: 500 });
  }
}
