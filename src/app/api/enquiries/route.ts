import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }
  const db = getDb();
  const rows = db.prepare("SELECT * FROM enquiries ORDER BY id DESC").all();
  return NextResponse.json({ enquiries: rows });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const fullName = String(body.full_name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const courseSlug = String(body.course_slug || "").trim();
    const message = String(body.message || "").trim();
    const type = body.type === "admission" ? "admission" : "enquiry";

    if (!fullName || !email || !phone) {
      return NextResponse.json({ error: "Full name, email, and phone number are required." }, { status: 400 });
    }

    const db = getDb();
    const res = db
      .prepare(
        "INSERT INTO enquiries (full_name, email, phone, course_slug, message, type, status) VALUES (?, ?, ?, ?, ?, ?, 'new')"
      )
      .run(fullName, email, phone, courseSlug, message, type);

    return NextResponse.json({ ok: true, id: Number(res.lastInsertRowid) }, { status: 201 });
  } catch (err) {
    console.error("Enquiry submit error:", err);
    return NextResponse.json({ error: "Could not submit enquiry." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ error: "Admin access required." }, { status: 403 });
  }

  try {
    const { id, status } = await req.json();
    if (!id || !["new", "contacted", "enrolled", "archived"].includes(status)) {
      return NextResponse.json({ error: "Invalid id or status." }, { status: 400 });
    }
    const db = getDb();
    db.prepare("UPDATE enquiries SET status = ? WHERE id = ?").run(status, Number(id));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 500 });
  }
}
