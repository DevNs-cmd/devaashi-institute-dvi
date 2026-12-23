import { NextResponse } from "next/server";

const LANGUAGE_MAP: Record<string, { language: string; version: string }> = {
  python: { language: "python", version: "3.10.0" },
  c: { language: "c", version: "10.2.0" },
  cpp: { language: "c++", version: "10.2.0" },
  java: { language: "java", version: "15.0.2" },
};

// Proxies to external sandboxed Piston execution API; never executes student code on the production server.
export async function POST(req: Request) {
  try {
    const { language, code, stdin } = await req.json();
    const spec = LANGUAGE_MAP[String(language)];
    if (!spec) {
      return NextResponse.json({ error: "Unsupported sandbox language." }, { status: 400 });
    }
    if (!code || String(code).length > 15000) {
      return NextResponse.json({ error: "Code is empty or exceeds 15,000 characters." }, { status: 400 });
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: spec.language,
          version: spec.version,
          files: [{ content: String(code) }],
          stdin: String(stdin || ""),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        return NextResponse.json(
          { error: `Managed sandbox returned status ${response.status}. Try again shortly.` },
          { status: 502 }
        );
      }

      const data = await response.json();
      const run = data.run || {};
      const compile = data.compile || {};
      return NextResponse.json({
        stdout: run.stdout || "",
        stderr: compile.stderr || run.stderr || "",
        exitCode: run.code ?? 0,
        sandboxProvider: "Managed Piston Container Sandbox",
      });
    } finally {
      clearTimeout(timeout);
    }
  } catch (err) {
    return NextResponse.json(
      {
        error:
          err instanceof Error && err.name === "AbortError"
            ? "Sandbox execution timed out."
            : "Could not reach external sandbox execution provider. Check internet connectivity.",
      },
      { status: 503 }
    );
  }
}
