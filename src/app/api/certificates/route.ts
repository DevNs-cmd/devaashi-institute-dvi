import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code")?.trim();
  const db = getDb();

  if (code) {
    const cert = db
      .prepare("SELECT * FROM certificates WHERE UPPER(certificate_code) = UPPER(?)")
      .get(code);
    if (!cert) {
      return NextResponse.json({ error: "No certificate found with that Certificate ID." }, { status: 404 });
    }
    return NextResponse.json({ certificate: cert });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  if (user.role === "admin" || user.role === "instructor") {
    const rows = db.prepare("SELECT * FROM certificates ORDER BY id DESC").all();
    return NextResponse.json({ certificates: rows });
  }
  const rows = db.prepare("SELECT * FROM certificates WHERE student_id = ? ORDER BY id DESC").all(user.id);
  return NextResponse.json({ certificates: rows });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "instructor")) {
    return NextResponse.json({ error: "Admin or instructor access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const studentName = String(body.student_name || "").trim();
    const courseTitle = String(body.course_title || "").trim();
    const grade = String(body.grade || "A").trim();
    const issueDate = String(body.issue_date || new Date().toISOString().slice(0, 10));
    const studentId = body.student_id ? Number(body.student_id) : null;

    if (!studentName || !courseTitle) {
      return NextResponse.json({ error: "Student name and course title are required." }, { status: 400 });
    }

    const db = getDb();
    const count = (db.prepare("SELECT COUNT(*) as c FROM certificates").get() as { c: number }).c + 1;
    const certCode = String(body.certificate_code || `DVI-${new Date().getFullYear()}-${String(count).padStart(4, "0")}`);

    db.prepare(`
      INSERT INTO certificates (certificate_code, student_id, student_name, course_title, issue_date, grade, status, issued_by)
      VALUES (?, ?, ?, ?, ?, ?, 'valid', ?)
    `).run(certCode, studentId, studentName, courseTitle, issueDate, grade, user.name);

    return NextResponse.json({ ok: true, certificate_code: certCode }, { status: 201 });
  } catch (err) {
    console.error("Issue certificate error:", err);
    return NextResponse.json({ error: "Failed to issue certificate." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }
  const { id, status } = await req.json();
  if (!id || !["valid", "revoked"].includes(status)) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  const db = getDb();
  db.prepare("UPDATE certificates SET status = ? WHERE id = ?").run(status, Number(id));
  return NextResponse.json({ ok: true });
}
