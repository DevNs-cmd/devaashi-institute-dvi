import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code")?.trim();
  const db = getDb();

  if (code) {
    const cert = db
      .prepare("SELECT * FROM internship_certificates WHERE UPPER(certificate_code) = UPPER(?)")
      .get(code);
    if (!cert) return NextResponse.json({ error: "Internship certificate not found." }, { status: 404 });
    return NextResponse.json({ certificate: cert });
  }

  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized." }, { status: 401 });

  if (user.role === "admin" || user.role === "partner_rep") {
    const rows = db.prepare("SELECT * FROM internship_certificates ORDER BY id DESC").all();
    return NextResponse.json({ certificates: rows });
  }
  const rows = db.prepare("SELECT * FROM internship_certificates WHERE student_id = ? ORDER BY id DESC").all(user.id);
  return NextResponse.json({ certificates: rows });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "partner_rep")) {
    return NextResponse.json({ error: "Authorized admin or partner manager access required." }, { status: 403 });
  }

  try {
    const body = await req.json();
    const studentName = String(body.student_name || "").trim();
    const roleTitle = String(body.role_title || "").trim();
    const issuingOrg = String(body.issuing_organisation || "Dev Aashi Institute").trim();
    const docType = String(body.doc_type || "Internship Completion Certificate").trim();
    const duration = String(body.duration || "").trim();
    const signatory = String(body.authorized_signatory || user.name).trim();
    const authorizedByPartner = Boolean(body.authorized_by_partner);

    if (!studentName || !roleTitle || !duration) {
      return NextResponse.json({ error: "Student name, role, and duration are required." }, { status: 400 });
    }

    // Never issue an AlgoForce-branded certificate without explicit partner authorization flag
    if (issuingOrg.toLowerCase().includes("algoforce") && !authorizedByPartner) {
      return NextResponse.json(
        { error: "AlgoForce AI certificates require explicit partner authorization confirmation." },
        { status: 400 }
      );
    }

    const db = getDb();
    const count = (db.prepare("SELECT COUNT(*) as c FROM internship_certificates").get() as { c: number }).c + 1;
    const prefix = issuingOrg.toLowerCase().includes("algoforce") ? "AF-INT" : "DVI-INT";
    const certCode = `${prefix}-${new Date().getFullYear()}-${String(count).padStart(4, "0")}`;

    db.prepare(`
      INSERT INTO internship_certificates (
        certificate_code, application_id, student_id, student_name, role_title,
        issuing_organisation, doc_type, duration, issue_date, authorized_signatory,
        authorized_by_partner, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'valid')
    `).run(
      certCode,
      body.application_id ? Number(body.application_id) : null,
      body.student_id ? Number(body.student_id) : null,
      studentName,
      roleTitle,
      issuingOrg,
      docType,
      duration,
      String(body.issue_date || new Date().toISOString().slice(0, 10)),
      signatory,
      authorizedByPartner ? 1 : 0
    );

    db.prepare(
      "INSERT INTO audit_logs (actor_id, actor_role, action, target_type, target_id, details) VALUES (?, ?, 'issue_internship_certificate', 'internship_certificate', ?, ?)"
    ).run(user.id, user.role, certCode, `${issuingOrg} | ${docType}`);

    return NextResponse.json({ ok: true, certificate_code: certCode }, { status: 201 });
  } catch (err) {
    console.error("Issue internship cert error:", err);
    return NextResponse.json({ error: "Failed to issue internship document." }, { status: 500 });
  }
}
