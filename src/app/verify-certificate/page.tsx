"use client";

import React, { useState } from "react";
import { Award, CheckCircle2, Search, XCircle } from "lucide-react";

interface CertResult {
  certificate_code: string;
  student_name: string;
  course_title: string;
  issue_date: string;
  grade: string;
  status: string;
  issued_by: string;
}

export default function VerifyCertificatePage() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CertResult | null>(null);
  const [error, setError] = useState("");

  async function handleVerify(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);

    try {
      const res = await fetch(`/api/certificates?code=${encodeURIComponent(code.trim())}`);
      if (res.ok) {
        const data = await res.json();
        setResult(data.certificate);
        return;
      }

      const intRes = await fetch(`/api/internships/certificates?code=${encodeURIComponent(code.trim())}`);
      if (intRes.ok) {
        const intData = await intRes.json();
        const c = intData.certificate;
        setResult({
          certificate_code: c.certificate_code,
          student_name: c.student_name,
          course_title: `${c.doc_type} — ${c.role_title} (${c.duration})`,
          issue_date: c.issue_date,
          grade: c.authorized_signatory,
          status: c.status,
          issued_by: c.issuing_organisation,
        });
        return;
      }

      setError("No course or internship certificate found with that Certificate ID.");
    } catch {
      setError("Network error while verifying certificate.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white min-h-[75vh]">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container max-w-3xl text-center space-y-3">
          <img
            src="/images/brand/dvi-emblem.png"
            alt="Dev Aashi Institute Seal"
            className="w-14 h-14 mx-auto object-contain"
          />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            Certificate Verification
          </h1>
          <p className="text-[#697386]">
            Verify the authenticity of any Dev Aashi Institute completion certificate using its unique Certificate ID (e.g., <code className="text-[#321078] font-semibold">DVI-2026-0001</code>).
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container max-w-xl space-y-6">
          <form onSubmit={handleVerify} className="dvi-card p-6 flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter Certificate ID (e.g. DVI-2026-0001)"
              className="flex-1 px-4 py-3 rounded-xl border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
            />
            <button
              type="submit"
              disabled={loading}
              className="dvi-btn-primary px-6 py-3 text-sm inline-flex items-center justify-center gap-2"
            >
              <Search className="w-4 h-4" />
              {loading ? "Checking..." : "Verify"}
            </button>
          </form>

          {error && (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-6 flex items-start gap-3">
              <XCircle className="w-6 h-6 text-red-600 shrink-0" />
              <div>
                <h2 className="text-sm font-bold text-red-800">Verification Failed</h2>
                <p className="text-xs text-red-700 mt-1">{error}</p>
              </div>
            </div>
          )}

          {result && (
            <div className="dvi-card p-8 space-y-5 border-2 border-[#4B16A8]/25">
              <div className="flex items-center justify-between border-b border-[#E8E9F0] pb-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/brand/dvi-logo-mark.jpeg"
                    alt="DVi Logo"
                    className="h-9 w-auto object-contain"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#321078]">
                      Dev Aashi Institute
                    </p>
                    <p className="text-[11px] text-[#697386]">Official Credential Record</p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold ${
                    result.status === "valid"
                      ? "bg-emerald-100 text-emerald-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {result.status === "valid" ? "VALID" : "REVOKED"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-xs text-[#697386]">Student Name</p>
                  <p className="font-bold text-[#202033]">{result.student_name}</p>
                </div>
                <div>
                  <p className="text-xs text-[#697386]">Certificate ID</p>
                  <p className="font-bold text-[#321078]">{result.certificate_code}</p>
                </div>
                <div>
                  <p className="text-xs text-[#697386]">Programme</p>
                  <p className="font-bold text-[#202033]">{result.course_title}</p>
                </div>
                <div>
                  <p className="text-xs text-[#697386]">Grade / Issue Date</p>
                  <p className="font-bold text-[#202033]">
                    Grade {result.grade} • {result.issue_date}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E8E9F0] flex items-center gap-2 text-xs text-[#697386]">
                <Award className="w-4 h-4 text-[#D8A52B]" />
                <span>Issued by {result.issued_by}</span>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
