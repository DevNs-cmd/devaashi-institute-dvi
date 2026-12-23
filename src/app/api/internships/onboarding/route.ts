import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const db = getDb();
  if (user.role === "admin" || user.role === "partner_rep" || user.role === "instructor") {
    const enrollments = db
      .prepare(`
        SELECT ie.*, a.full_name as student_name, a.application_code
        FROM internship_enrollments ie
        JOIN internship_applications a ON ie.application_id = a.id
        ORDER BY ie.id DESC
      `)
      .all();
    const tasks = db.prepare("SELECT * FROM internship_tasks ORDER BY id DESC").all();
    const submissions = db.prepare("SELECT * FROM internship_submissions ORDER BY id DESC").all();
    return NextResponse.json({ enrollments, tasks, submissions });
  }

  const enrollments = db
    .prepare(`
      SELECT ie.*, a.full_name as student_name, a.application_code
      FROM internship_enrollments ie
      JOIN internship_applications a ON ie.application_id = a.id
      WHERE ie.student_id = ? OR LOWER(a.email) = LOWER(?)
      ORDER BY ie.id DESC
    `)
    .all(user.id, user.email) as { id: number }[];

  const ids = enrollments.map((e) => e.id);
  if (ids.length === 0) return NextResponse.json({ enrollments: [], tasks: [], submissions: [], feedback: [] });

  const placeholders = ids.map(() => "?").join(",");
  const tasks = db.prepare(`SELECT * FROM internship_tasks WHERE enrollment_id IN (${placeholders}) ORDER BY id DESC`).all(...ids);
  const submissions = db.prepare(`SELECT * FROM internship_submissions WHERE enrollment_id IN (${placeholders}) ORDER BY id DESC`).all(...ids);
  const feedback = db
    .prepare(`SELECT * FROM internship_reviews WHERE enrollment_id IN (${placeholders}) AND is_internal_note = 0 ORDER BY id DESC`)
    .all(...ids);

  return NextResponse.json({ enrollments, tasks, submissions, feedback });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  const body = await req.json();
  const db = getDb();

  if (body.action === "submit_weekly") {
    db.prepare(`
      INSERT INTO internship_submissions (enrollment_id, task_id, student_id, week_label, summary, submission_url)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(
      Number(body.enrollment_id),
      body.task_id ? Number(body.task_id) : null,
      user.id,
      String(body.week_label || "Week 1"),
      String(body.summary || ""),
      String(body.submission_url || "")
    );
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  if (user.role === "admin" || user.role === "partner_rep" || user.role === "instructor") {
    if (body.action === "add_task") {
      db.prepare("INSERT INTO internship_tasks (enrollment_id, title, description, due_date) VALUES (?, ?, ?, ?)").run(
        Number(body.enrollment_id),
        String(body.title),
        String(body.description || ""),
        String(body.due_date || "")
      );
      return NextResponse.json({ ok: true }, { status: 201 });
    }
    if (body.action === "mentor_feedback") {
      db.prepare(
        "INSERT INTO internship_reviews (enrollment_id, reviewer_id, is_internal_note, comment) VALUES (?, ?, 0, ?)"
      ).run(Number(body.enrollment_id), user.id, String(body.comment));
      if (body.completion_pct !== undefined) {
        db.prepare("UPDATE internship_enrollments SET completion_pct = ?, final_status = ? WHERE id = ?").run(
          Number(body.completion_pct),
          String(body.final_status || "In Progress"),
          Number(body.enrollment_id)
        );
      }
      return NextResponse.json({ ok: true });
    }
  }

  return NextResponse.json({ error: "Invalid action." }, { status: 400 });
}
