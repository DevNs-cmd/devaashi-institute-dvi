import { NextResponse } from "next/server";
import type { DatabaseSync as DatabaseSyncType } from "node:sqlite";
import { createRequire } from "node:module";

const nodeRequire = createRequire(import.meta.url);
const { DatabaseSync } = nodeRequire("node:sqlite") as {
  DatabaseSync: typeof DatabaseSyncType;
};

// Isolated in-memory SQLite sandbox per request — zero filesystem or production DB access
export async function POST(req: Request) {
  try {
    const { sql } = await req.json();
    const queryText = String(sql || "").trim();
    if (!queryText) {
      return NextResponse.json({ error: "Please enter SQL statements to execute." }, { status: 400 });
    }
    if (queryText.length > 8000) {
      return NextResponse.json({ error: "Query exceeds 8,000 character sandbox limit." }, { status: 400 });
    }
    // Block ATTACH DATABASE or PRAGMA file operations
    if (/\b(ATTACH|LOAD_EXTENSION)\b/i.test(queryText)) {
      return NextResponse.json({ error: "ATTACH and extension loading are disabled in the sandbox." }, { status: 403 });
    }

    const memDb = new DatabaseSync(":memory:");
    try {
      const statements = queryText
        .split(";")
        .map((s) => s.trim())
        .filter(Boolean);

      let lastRows: Record<string, unknown>[] = [];
      let messages: string[] = [];

      for (const stmtSql of statements) {
        const upper = stmtSql.toUpperCase();
        if (upper.startsWith("SELECT") || upper.startsWith("WITH") || upper.startsWith("PRAGMA TABLE_INFO")) {
          const rows = memDb.prepare(stmtSql).all() as Record<string, unknown>[];
          lastRows = rows.slice(0, 100);
          messages.push(`Returned ${rows.length} row(s).`);
        } else {
          const info = memDb.prepare(stmtSql).run();
          messages.push(`Executed statement (changes: ${info.changes}).`);
        }
      }

      return NextResponse.json({
        rows: lastRows,
        messages,
      });
    } finally {
      memDb.close();
    }
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "SQL execution error." },
      { status: 400 }
    );
  }
}
