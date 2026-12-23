import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb } from "@/lib/db";
import { createSessionToken, getSessionCookieName } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const { name, email, password, phone } = await req.json();
    if (!name || !email || !password || String(password).length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 characters) are required." },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const db = getDb();
    const existing = db.prepare("SELECT id FROM users WHERE email = ?").get(normalizedEmail);
    if (existing) {
      return NextResponse.json({ error: "An account with this email already exists." }, { status: 409 });
    }

    const hash = bcrypt.hashSync(String(password), 10);
    const result = db
      .prepare("INSERT INTO users (name, email, password_hash, role, phone) VALUES (?, ?, ?, 'student', ?)")
      .run(String(name).trim(), normalizedEmail, hash, String(phone || "").trim());

    const userId = Number(result.lastInsertRowid);
    const token = await createSessionToken({
      id: userId,
      name: String(name).trim(),
      email: normalizedEmail,
      role: "student",
    });

    const res = NextResponse.json(
      { user: { id: userId, name: String(name).trim(), email: normalizedEmail, role: "student" } },
      { status: 201 }
    );
    res.cookies.set(getSessionCookieName(), token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch (err) {
    console.error("Register error:", err);
    return NextResponse.json({ error: "Registration failed." }, { status: 500 });
  }
}
