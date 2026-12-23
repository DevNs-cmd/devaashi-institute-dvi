import { NextResponse } from "next/server";
import path from "node:path";
import fs from "node:fs";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(_req: Request, context: { params: Promise<{ id: string }> }) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "partner_rep")) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 403 });
  }

  const { id } = await context.params;
  const db = getDb();
  const doc = db
    .prepare("SELECT file_name, stored_path FROM internship_application_documents WHERE id = ?")
    .get(Number(id)) as { file_name: string; stored_path: string } | undefined;

  if (!doc) return NextResponse.json({ error: "Document not found." }, { status: 404 });

  const fullPath = path.join(process.cwd(), "data", "uploads", doc.stored_path);
  if (!fs.existsSync(fullPath)) {
    return NextResponse.json({ error: "File missing on disk." }, { status: 404 });
  }

  const bytes = fs.readFileSync(fullPath);
  return new NextResponse(bytes, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${doc.file_name.replace(/"/g, "")}"`,
    },
  });
}
