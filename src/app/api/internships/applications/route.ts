import { NextResponse } from "next/server";
import path from "node:path";
import fs from "node:fs";
import crypto from "node:crypto";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in." }, { status: 401 });
  }

  const db = getDb();
  if (user.role === "admin" || user.role === "partner_rep") {
    const apps = db
      .prepare(`
        SELECT a.*, o.title as opportunity_title
        FROM internship_applications a
        LEFT JOIN internship_opportunities o ON a.opportunity_id = o.id
        ORDER BY a.id DESC
      `)
      .all() as Record<string, unknown>[];

    const docs = db.prepare("SELECT id, application_id, doc_type, file_name FROM internship_application_documents").all();
    const notes = db
      .prepare("SELECT id, application_id, is_internal_note, comment, created_at FROM internship_reviews WHERE application_id IS NOT NULL ORDER BY id DESC")
      .all();

    return NextResponse.json({ applications: apps, documents: docs, reviews: notes });
  }

  // Student sees ONLY their own applications and NEVER internal reviewer notes
  const apps = db
    .prepare(`
      SELECT a.id, a.application_code, a.opportunity_id, a.full_name, a.preferred_role,
             a.preferred_mode, a.status, a.interview_info, a.applicant_message, a.created_at,
             o.title as opportunity_title
      FROM internship_applications a
      LEFT JOIN internship_opportunities o ON a.opportunity_id = o.id
      WHERE a.student_id = ? OR LOWER(a.email) = LOWER(?)
      ORDER BY a.id DESC
    `)
    .all(user.id, user.email);

  return NextResponse.json({ applications: apps, documents: [], reviews: [] });
}

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const user = await getCurrentUser();

    const fullName = String(formData.get("full_name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const instituteName = String(formData.get("institute_name") || "Dev Aashi Institute").trim();
    const qualification = String(formData.get("qualification") || "").trim();
    const skills = String(formData.get("skills") || "").trim();
    const preferredRole = String(formData.get("preferred_role") || "").trim();
    const preferredMode = String(formData.get("preferred_mode") || "Hybrid").trim();
    const availability = String(formData.get("availability") || "").trim();
    const declaration = formData.get("declaration_accepted") === "true";

    if (!fullName || !email || !phone || !qualification || !skills || !preferredRole || !declaration) {
      return NextResponse.json(
        { error: "Please complete all required fields and accept the programme declarations." },
        { status: 400 }
      );
    }

    const db = getDb();
    const count = (db.prepare("SELECT COUNT(*) as c FROM internship_applications").get() as { c: number }).c + 1;
    const appCode = `INT-${new Date().getFullYear()}-${String(count).padStart(4, "0")}`;
    const oppIdRaw = formData.get("opportunity_id");
    const opportunityId = oppIdRaw ? Number(oppIdRaw) : null;

    const res = db
      .prepare(`
        INSERT INTO internship_applications (
          application_code, opportunity_id, student_id, full_name, email, phone, dob, address,
          institute_name, qualification, devaashi_course, year_semester, skills,
          preferred_role, preferred_mode, availability, start_date, experience,
          portfolio_url, linkedin_url, github_url, declaration_accepted, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 'Submitted')
      `)
      .run(
        appCode,
        opportunityId,
        user?.id ?? null,
        fullName,
        email,
        phone,
        String(formData.get("dob") || ""),
        String(formData.get("address") || ""),
        instituteName,
        qualification,
        String(formData.get("devaashi_course") || ""),
        String(formData.get("year_semester") || ""),
        skills,
        preferredRole,
        preferredMode,
        availability,
        String(formData.get("start_date") || ""),
        String(formData.get("experience") || ""),
        String(formData.get("portfolio_url") || ""),
        String(formData.get("linkedin_url") || ""),
        String(formData.get("github_url") || "")
      );

    const applicationId = Number(res.lastInsertRowid);
    const uploadsDir = path.join(process.cwd(), "data", "uploads");
    if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

    const saveFile = async (field: string, docType: string) => {
      const file = formData.get(field);
      if (file && typeof file === "object" && "arrayBuffer" in file && file.size > 0) {
        const buffer = Buffer.from(await file.arrayBuffer());
        const ext = path.extname(file.name || ".pdf").slice(0, 10) || ".pdf";
        const storedName = `${crypto.randomUUID()}${ext}`;
        const fullPath = path.join(uploadsDir, storedName);
        fs.writeFileSync(fullPath, buffer);
        db.prepare(
          "INSERT INTO internship_application_documents (application_id, doc_type, file_name, stored_path) VALUES (?, ?, ?, ?)"
        ).run(applicationId, docType, file.name || `${docType}${ext}`, storedName);
      }
    };

    await saveFile("resume", "Resume");
    await saveFile("additional_doc", "Additional Document");

    db.prepare(
      "INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, details) VALUES (?, ?, 'submit_application', 'internship_application', ?, ?)"
    ).run(user?.id ?? null, user?.role ?? "applicant", appCode, preferredRole);

    return NextResponse.json({ ok: true, application_code: appCode }, { status: 201 });
  } catch (err) {
    console.error("Application submit error:", err);
    return NextResponse.json({ error: "Could not submit internship application." }, { status: 500 });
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
    if (!id) return NextResponse.json({ error: "Application id required." }, { status: 400 });

    const db = getDb();
    const existing = db.prepare("SELECT * FROM internship_applications WHERE id = ?").get(id) as
      | { id: number; student_id: number | null; preferred_role: string; application_code: string }
      | undefined;
    if (!existing) return NextResponse.json({ error: "Application not found." }, { status: 404 });

    if (body.status) {
      db.prepare(
        "UPDATE internship_applications SET status = ?, interview_info = COALESCE(?, interview_info), applicant_message = COALESCE(?, applicant_message), updated_at = datetime('now') WHERE id = ?"
      ).run(
        String(body.status),
        body.interview_info ?? null,
        body.applicant_message ?? null,
        id
      );

      db.prepare(
        "INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, details) VALUES (?, ?, 'update_application_status', 'internship_application', ?, ?)"
      ).run(user.id, user.role, existing.application_code, `status=${body.status}`);

      // Create onboarding enrollment automatically when Offer Issued or Internship Started
      if (body.status === "Offer Issued" || body.status === "Internship Started") {
        const partner = db.prepare("SELECT id FROM partners ORDER BY id ASC LIMIT 1").get() as { id: number };
        db.prepare(`
          INSERT OR IGNORE INTO internship_enrollments (application_id, student_id, partner_id, role_title, supervisor_name, objectives)
          VALUES (?, ?, ?, ?, ?, ?)
        `).run(
          id,
          existing.student_id,
          partner.id,
          existing.preferred_role,
          String(body.supervisor_name || "Assigned Programme Mentor"),
          "Complete assigned onboarding tasks, weekly progress reports, and final assessment."
        );
      }
    }

    if (body.internal_note) {
      db.prepare(
        "INSERT INTO internship_reviews (application_id, reviewer_id, is_internal_note, comment) VALUES (?, ?, 1, ?)"
      ).run(id, user.id, String(body.internal_note));
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Update application error:", err);
    return NextResponse.json({ error: "Failed to update application." }, { status: 500 });
  }
}
