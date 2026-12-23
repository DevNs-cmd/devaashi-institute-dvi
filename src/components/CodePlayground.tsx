"use client";

import React, { useState } from "react";
import {
  Play,
  RotateCcw,
  Trash2,
  Maximize2,
  Minimize2,
  Save,
  Download,
  Terminal,
  Code2,
} from "lucide-react";

const WEB_TEMPLATES: Record<string, { label: string; html: string; css: string; js: string }> = {
  card: {
    label: "Course Card",
    html: `<div class="card">\n  <span class="badge">NEW</span>\n  <h2>Python Programming</h2>\n  <p>3 Months • Practical Lab + Project</p>\n  <button id="enrollBtn">Check Fee</button>\n  <p id="feeMsg"></p>\n</div>`,
    css: `body { font-family: sans-serif; background: #F7F8FC; padding: 24px; }\n.card { background: #fff; border: 1px solid #E8E9F0; border-radius: 14px; padding: 20px; max-width: 320px; }\n.badge { background: #D8A52B; color: #202033; font-size: 11px; font-weight: 700; padding: 3px 8px; border-radius: 999px; }\nbutton { background: #4B16A8; color: #fff; border: none; padding: 8px 14px; border-radius: 8px; cursor: pointer; }`,
    js: `document.getElementById("enrollBtn").addEventListener("click", () => {\n  document.getElementById("feeMsg").textContent = "Poster-listed fee: ₹5,700";\n});`,
  },
  grid: {
    label: "Responsive Grid",
    html: `<div class="grid">\n  <div class="box">HTML5</div>\n  <div class="box">CSS3</div>\n  <div class="box">JavaScript</div>\n</div>`,
    css: `.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 12px; padding: 16px; font-family: sans-serif; }\n.box { background: #321078; color: #fff; padding: 20px; border-radius: 10px; text-align: center; font-weight: bold; }`,
    js: `console.log("CSS Grid loaded!");`,
  },
};

interface CodePlaygroundProps {
  initialLanguage?: "html" | "css" | "javascript" | "python" | "c" | "cpp" | "java" | "sql";
  initialCode?: string;
  isLoggedIn?: boolean;
}

export function CodePlayground({
  initialLanguage = "html",
  initialCode = "",
  isLoggedIn = false,
}: CodePlaygroundProps) {
  const isWebDefault = initialLanguage === "html" || initialLanguage === "css" || initialLanguage === "javascript";
  const [mode, setMode] = useState<"web" | "code">(isWebDefault ? "web" : "code");

  // Web playground state
  const [activeTab, setActiveTab] = useState<"html" | "css" | "js">(
    initialLanguage === "css" ? "css" : initialLanguage === "javascript" ? "js" : "html"
  );
  const [htmlCode, setHtmlCode] = useState(
    initialLanguage === "html" && initialCode ? initialCode : WEB_TEMPLATES.card.html
  );
  const [cssCode, setCssCode] = useState(
    initialLanguage === "css" && initialCode ? initialCode : WEB_TEMPLATES.card.css
  );
  const [jsCode, setJsCode] = useState(
    initialLanguage === "javascript" && initialCode ? initialCode : WEB_TEMPLATES.card.js
  );
  const [srcDoc, setSrcDoc] = useState(() => buildWebDoc(
    initialLanguage === "html" && initialCode ? initialCode : WEB_TEMPLATES.card.html,
    initialLanguage === "css" && initialCode ? initialCode : WEB_TEMPLATES.card.css,
    initialLanguage === "javascript" && initialCode ? initialCode : WEB_TEMPLATES.card.js
  ));
  const [fullScreen, setFullScreen] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  // Non-web sandbox state
  const [lang, setLang] = useState<"python" | "c" | "cpp" | "java" | "sql">(
    !isWebDefault ? (initialLanguage as "python" | "c" | "cpp" | "java" | "sql") : "python"
  );
  const [code, setCode] = useState(
    !isWebDefault && initialCode
      ? initialCode
      : `print("Hello from Dev Aashi Learning Hub!")\nfor i in range(1, 4):\n    print("Practice step", i)`
  );
  const [running, setRunning] = useState(false);
  const [stdout, setStdout] = useState("");
  const [stderr, setStderr] = useState("");
  const [sqlRows, setSqlRows] = useState<Record<string, unknown>[]>([]);

  function buildWebDoc(h: string, c: string, j: string) {
    return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${c}</style></head><body>${h}<script>${j}<\/script></body></html>`;
  }

  function runWeb() {
    setSrcDoc(buildWebDoc(htmlCode, cssCode, jsCode));
  }

  function resetWeb() {
    setHtmlCode(WEB_TEMPLATES.card.html);
    setCssCode(WEB_TEMPLATES.card.css);
    setJsCode(WEB_TEMPLATES.card.js);
    setSrcDoc(buildWebDoc(WEB_TEMPLATES.card.html, WEB_TEMPLATES.card.css, WEB_TEMPLATES.card.js));
  }

  function clearWeb() {
    setHtmlCode("");
    setCssCode("");
    setJsCode("");
    setSrcDoc("");
  }

  function downloadWebProject() {
    const blob = new Blob([buildWebDoc(htmlCode, cssCode, jsCode)], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "devaashi-playground.html";
    a.click();
    URL.revokeObjectURL(url);
  }

  async function saveSnippet() {
    setSaveMessage("");
    if (isLoggedIn) {
      const res = await fetch("/api/learning-progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "save_snippet",
          title: mode === "web" ? "Web Playground Project" : `${lang.toUpperCase()} Snippet`,
          language: mode === "web" ? "html" : lang,
          html_code: htmlCode,
          css_code: cssCode,
          js_code: jsCode,
          code,
        }),
      });
      if (res.ok) {
        setSaveMessage("Saved to your Student Portal!");
        return;
      }
    }
    localStorage.setItem(
      "dvi_playground_backup",
      JSON.stringify({ mode, htmlCode, cssCode, jsCode, lang, code })
    );
    setSaveMessage("Saved locally in browser (sign in to sync to Portal).");
  }

  async function runCodeSandbox() {
    setRunning(true);
    setStdout("");
    setStderr("");
    setSqlRows([]);

    try {
      if (lang === "sql") {
        const res = await fetch("/api/sandbox/sql", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sql: code }),
        });
        const data = await res.json();
        if (!res.ok) {
          setStderr(data.error || "SQL error.");
        } else {
          setStdout((data.messages || []).join("\n"));
          setSqlRows(data.rows || []);
        }
      } else {
        const res = await fetch("/api/sandbox/execute", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ language: lang, code }),
        });
        const data = await res.json();
        if (!res.ok) {
          setStderr(data.error || "Execution error.");
        } else {
          setStdout(data.stdout || "");
          setStderr(data.stderr || "");
        }
      }
    } catch {
      setStderr("Could not connect to sandbox runner.");
    } finally {
      setRunning(false);
    }
  }

  return (
    <div
      className={`border border-[#E8E9F0] rounded-2xl bg-white overflow-hidden shadow-xs ${
        fullScreen ? "fixed inset-4 z-50 flex flex-col shadow-2xl" : ""
      }`}
    >
      {/* Header */}
      <div className="bg-[#F7F8FC] border-b border-[#E8E9F0] px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Code2 className="w-4 h-4 text-[#4B16A8]" />
          <span className="text-sm font-bold text-[#321078]">Interactive Coding Playground</span>
          <div className="ml-2 inline-flex rounded-lg bg-white border border-[#E8E9F0] p-0.5">
            <button
              type="button"
              onClick={() => setMode("web")}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                mode === "web" ? "bg-[#4B16A8] text-white" : "text-[#697386]"
              }`}
            >
              HTML / CSS / JS
            </button>
            <button
              type="button"
              onClick={() => setMode("code")}
              className={`px-2.5 py-1 rounded-md text-xs font-semibold ${
                mode === "code" ? "bg-[#4B16A8] text-white" : "text-[#697386]"
              }`}
            >
              Python / C / C++ / Java / SQL
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {mode === "web" ? (
            <>
              <select
                aria-label="Load template"
                onChange={(e) => {
                  const t = WEB_TEMPLATES[e.target.value];
                  if (t) {
                    setHtmlCode(t.html);
                    setCssCode(t.css);
                    setJsCode(t.js);
                    setSrcDoc(buildWebDoc(t.html, t.css, t.js));
                  }
                }}
                className="text-xs border border-[#E8E9F0] rounded-lg px-2 py-1.5 bg-white text-[#202033]"
              >
                <option value="">Templates...</option>
                <option value="card">Course Card</option>
                <option value="grid">Responsive Grid</option>
              </select>
              <button
                type="button"
                onClick={runWeb}
                className="dvi-btn-primary px-3 py-1.5 text-xs inline-flex items-center gap-1"
              >
                <Play className="w-3.5 h-3.5" /> Run
              </button>
              <button
                type="button"
                onClick={resetWeb}
                className="dvi-btn-outline px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
              <button
                type="button"
                onClick={clearWeb}
                className="dvi-btn-outline px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear
              </button>
              <button
                type="button"
                onClick={downloadWebProject}
                className="dvi-btn-outline px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Download
              </button>
            </>
          ) : (
            <>
              <select
                aria-label="Select programming language"
                value={lang}
                onChange={(e) => setLang(e.target.value as "python" | "c" | "cpp" | "java" | "sql")}
                className="text-xs border border-[#E8E9F0] rounded-lg px-2.5 py-1.5 bg-white font-semibold text-[#321078]"
              >
                <option value="python">Python 3</option>
                <option value="sql">SQL (In-Memory Sandbox)</option>
                <option value="c">C</option>
                <option value="cpp">C++</option>
                <option value="java">Java</option>
              </select>
              <button
                type="button"
                onClick={runCodeSandbox}
                disabled={running}
                className="dvi-btn-primary px-3.5 py-1.5 text-xs inline-flex items-center gap-1 disabled:opacity-60"
              >
                <Play className="w-3.5 h-3.5" /> {running ? "Running..." : "Run in Sandbox"}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={saveSnippet}
            className="dvi-btn-outline px-2.5 py-1.5 text-xs inline-flex items-center gap-1"
          >
            <Save className="w-3.5 h-3.5" /> Save
          </button>
          <button
            type="button"
            onClick={() => setFullScreen(!fullScreen)}
            title="Toggle full-screen"
            className="p-1.5 rounded-lg border border-[#E8E9F0] bg-white text-[#697386] hover:text-[#321078]"
          >
            {fullScreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {saveMessage && (
        <div className="px-4 py-1.5 bg-emerald-50 border-b border-emerald-200 text-xs font-medium text-emerald-700">
          {saveMessage}
        </div>
      )}

      {/* Body */}
      {mode === "web" ? (
        <div className={`grid grid-cols-1 lg:grid-cols-2 ${fullScreen ? "flex-1 min-h-0" : "min-h-[360px]"}`}>
          <div className="border-b lg:border-b-0 lg:border-r border-[#E8E9F0] flex flex-col">
            <div className="flex border-b border-[#E8E9F0] bg-[#F7F8FC]">
              {(["html", "css", "js"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold uppercase tracking-wider border-b-2 ${
                    activeTab === tab
                      ? "border-[#4B16A8] text-[#4B16A8] bg-white"
                      : "border-transparent text-[#697386]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            <textarea
              spellCheck={false}
              value={activeTab === "html" ? htmlCode : activeTab === "css" ? cssCode : jsCode}
              onChange={(e) => {
                if (activeTab === "html") setHtmlCode(e.target.value);
                else if (activeTab === "css") setCssCode(e.target.value);
                else setJsCode(e.target.value);
              }}
              className="flex-1 w-full p-4 font-mono text-xs text-[#202033] bg-white focus:outline-none resize-none min-h-[280px]"
            />
          </div>

          <div className="flex flex-col bg-white">
            <div className="px-4 py-2 bg-[#F7F8FC] border-b border-[#E8E9F0] text-[11px] font-semibold text-[#697386] uppercase tracking-wider">
              Sandboxed Live Preview
            </div>
            <iframe
              title="Sandboxed Web Preview"
              sandbox="allow-scripts"
              srcDoc={srcDoc}
              className="w-full flex-1 min-h-[280px] bg-white"
            />
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[340px]">
          <textarea
            spellCheck={false}
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full p-4 font-mono text-xs text-[#202033] bg-white border-b lg:border-b-0 lg:border-r border-[#E8E9F0] focus:outline-none resize-none min-h-[280px]"
          />
          <div className="flex flex-col bg-[#F7F8FC] p-4 space-y-3">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#321078] uppercase tracking-wider">
              <Terminal className="w-3.5 h-3.5" />
              {lang === "sql" ? "Isolated In-Memory SQL Output" : "Managed Container Sandbox Output"}
            </div>
            {stderr && (
              <pre className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-mono text-red-700 whitespace-pre-wrap">
                {stderr}
              </pre>
            )}
            {stdout && (
              <pre className="p-3 rounded-lg bg-white border border-[#E8E9F0] text-xs font-mono text-[#202033] whitespace-pre-wrap">
                {stdout}
              </pre>
            )}
            {sqlRows.length > 0 && (
              <div className="overflow-x-auto rounded-lg border border-[#E8E9F0] bg-white">
                <table className="w-full text-xs text-left">
                  <thead className="bg-[#F7F8FC] border-b border-[#E8E9F0]">
                    <tr>
                      {Object.keys(sqlRows[0]).map((col) => (
                        <th key={col} className="px-3 py-2 font-bold text-[#321078]">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E9F0]">
                    {sqlRows.map((row, idx) => (
                      <tr key={idx}>
                        {Object.values(row).map((val, cIdx) => (
                          <td key={cIdx} className="px-3 py-2 text-[#202033]">
                            {String(val)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
            {!stdout && !stderr && sqlRows.length === 0 && (
              <p className="text-xs text-[#697386]">
                Click &ldquo;Run in Sandbox&rdquo; to execute your code safely. Arbitrary student code is never executed on the production web server.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
