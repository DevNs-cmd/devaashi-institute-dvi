import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const db = getDb();
  const partners = db.prepare("SELECT * FROM partners ORDER BY id ASC").all();
  const announcements = db.prepare("SELECT * FROM partnership_announcements ORDER BY id DESC").all();
  return NextResponse.json({ partners, announcements });
}

export async function PATCH(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "partner_rep")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  const body = await req.json();
  const db = getDb();

  if (body.action === "update_partner") {
    db.prepare(`
      UPDATE partners SET
        name = ?, website = ?, designation = ?, description = ?,
        published = ?, show_on_homepage = ?, updated_at = datetime('now')
      WHERE id = ?
    `).run(
      String(body.name),
      String(body.website),
      String(body.designation),
      String(body.description),
      body.published ? 1 : 0,
      body.show_on_homepage ? 1 : 0,
      Number(body.id)
    );
    return NextResponse.json({ ok: true });
  }

  if (body.action === "add_announcement") {
    db.prepare("INSERT INTO partnership_announcements (partner_id, title, body, published) VALUES (?, ?, ?, 1)").run(
      Number(body.partner_id || 1),
      String(body.title),
      String(body.body)
    );
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  return NextResponse.json({ error: "Unsupported action." }, { status: 400 });
}
