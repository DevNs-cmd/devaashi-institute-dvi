import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const all = searchParams.get("all") === "1";
  const user = all ? await getCurrentUser() : null;
  const db = getDb();

  if (all && user?.role === "admin") {
    const rows = db.prepare("SELECT * FROM testimonials ORDER BY id DESC").all();
    return NextResponse.json({ testimonials: rows });
  }

  const rows = db.prepare("SELECT * FROM testimonials WHERE verified = 1 ORDER BY id DESC").all();
  return NextResponse.json({ testimonials: rows });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const studentName = String(body.student_name || "").trim();
    const courseTitle = String(body.course_title || "").trim();
    const quote = String(body.quote || "").trim();
    const rating = Math.min(5, Math.max(1, Number(body.rating || 5)));

    if (!studentName || !courseTitle || !quote) {
      return NextResponse.json({ error: "Name, course, and testimonial text are required." }, { status: 400 });
    }

    const user = await getCurrentUser();
    const verified = user?.role === "admin" && body.verified ? 1 : 0;

    const db = getDb();
    const res = db
      .prepare("INSERT INTO testimonials (student_name, course_title, quote, rating, verified) VALUES (?, ?, ?, ?, ?)")
      .run(studentName, courseTitle, quote, rating, verified);

    return NextResponse.json({ ok: true, id: Number(res.lastInsertRowid), verified: Boolean(verified) }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Could not save testimonial." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const { id, verified } = await req.json();
    const db = getDb();
    db.prepare("UPDATE testimonials SET verified = ? WHERE id = ?").run(verified ? 1 : 0, Number(id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Could not update testimonial." }, { status: 500 });
  }
}
