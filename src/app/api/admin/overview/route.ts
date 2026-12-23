import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "instructor")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  const db = getDb();
  const students = db
    .prepare("SELECT id, name, email, phone, created_at FROM users WHERE role = 'student' ORDER BY id DESC")
    .all();
  const enrollments = db
    .prepare(`
      SELECT e.id, e.student_id, e.course_id, e.status, e.progress_pct, e.enrolled_at,
             u.name as student_name, u.email as student_email, c.title as course_title
      FROM enrollments e
      JOIN users u ON e.student_id = u.id
      JOIN courses c ON e.course_id = c.id
      ORDER BY e.id DESC
    `)
    .all();

  const settingsRows = db.prepare("SELECT key, value_json FROM institute_settings").all() as {
    key: string;
    value_json: string;
  }[];
  const settings: Record<string, unknown> = {};
  for (const row of settingsRows) {
    settings[row.key] = JSON.parse(row.value_json);
  }

  return NextResponse.json({ students, enrollments, settings });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "instructor")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const db = getDb();

    if (body.action === "update_enrollment") {
      db.prepare("UPDATE enrollments SET progress_pct = ?, status = ? WHERE id = ?").run(
        Math.min(100, Math.max(0, Number(body.progress_pct || 0))),
        body.status === "completed" ? "completed" : "active",
        Number(body.enrollment_id)
      );
      return NextResponse.json({ ok: true });
    }

    if (body.action === "enroll_student") {
      db.prepare(
        "INSERT OR IGNORE INTO enrollments (student_id, course_id, status, progress_pct) VALUES (?, ?, 'active', 0)"
      ).run(Number(body.student_id), Number(body.course_id));
      return NextResponse.json({ ok: true });
    }

    if (user.role === "admin" && body.action === "update_setting") {
      db.prepare(
        "INSERT INTO institute_settings (key, value_json) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json"
      ).run(String(body.key), JSON.stringify(body.value));
      return NextResponse.json({ ok: true });
    }

    return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
  } catch (err) {
    console.error("Admin overview patch error:", err);
    return NextResponse.json({ error: "Failed to update." }, { status: 500 });
  }
}
