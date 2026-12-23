import { NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ progress: [], snippets: [] });
  }

  const db = getDb();
  const progress = db.prepare("SELECT * FROM learning_progress WHERE user_id = ?").all(user.id);
  const snippets = db
    .prepare("SELECT * FROM saved_snippets WHERE user_id = ? ORDER BY updated_at DESC")
    .all(user.id);
  return NextResponse.json({ progress, snippets });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Please sign in to save your progress." }, { status: 401 });
  }

  try {
    const body = await req.json();
    const db = getDb();

    if (body.action === "save_snippet") {
      const title = String(body.title || "Untitled Snippet").trim();
      const language = String(body.language || "html");
      db.prepare(`
        INSERT INTO saved_snippets (user_id, title, language, html_code, css_code, js_code, code)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `).run(
        user.id,
        title,
        language,
        String(body.html_code || ""),
        String(body.css_code || ""),
        String(body.js_code || ""),
        String(body.code || "")
      );
      return NextResponse.json({ ok: true });
    }

    const topicId = String(body.topic_id || "").trim();
    if (!topicId) {
      return NextResponse.json({ error: "topic_id is required." }, { status: 400 });
    }

    const existing = db
      .prepare("SELECT * FROM learning_progress WHERE user_id = ? AND topic_id = ?")
      .get(user.id, topicId) as
      | { completed: number; bookmarked: number; quiz_score: number | null; quiz_total: number | null }
      | undefined;

    const completed = body.completed !== undefined ? (body.completed ? 1 : 0) : existing?.completed ?? 0;
    const bookmarked = body.bookmarked !== undefined ? (body.bookmarked ? 1 : 0) : existing?.bookmarked ?? 0;
    const quizScore = body.quiz_score !== undefined ? Number(body.quiz_score) : existing?.quiz_score ?? null;
    const quizTotal = body.quiz_total !== undefined ? Number(body.quiz_total) : existing?.quiz_total ?? null;

    db.prepare(`
      INSERT INTO learning_progress (user_id, topic_id, completed, bookmarked, quiz_score, quiz_total, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, datetime('now'))
      ON CONFLICT(user_id, topic_id) DO UPDATE SET
        completed = excluded.completed,
        bookmarked = excluded.bookmarked,
        quiz_score = excluded.quiz_score,
        quiz_total = excluded.quiz_total,
        updated_at = datetime('now')
    `).run(user.id, topicId, completed, bookmarked, quizScore, quizTotal);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Learning progress error:", err);
    return NextResponse.json({ error: "Failed to save progress." }, { status: 500 });
  }
}
