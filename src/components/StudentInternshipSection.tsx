"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Award, Briefcase, CheckCircle2, ClipboardList, Send } from "lucide-react";

interface StudentApp {
  id: number;
  application_code: string;
  preferred_role: string;
  preferred_mode: string;
  status: string;
  interview_info: string;
  applicant_message: string;
  created_at: string;
}

interface Enrollment {
  id: number;
  role_title: string;
  supervisor_name: string;
  objectives: string;
  completion_pct: number;
  final_status: string;
}

interface Task {
  id: number;
  enrollment_id: number;
  title: string;
  description: string;
  due_date: string;
  status: string;
}

interface Submission {
  id: number;
  enrollment_id: number;
  week_label: string;
  summary: string;
  submission_url: string;
  submitted_at: string;
}

interface Feedback {
  id: number;
  comment: string;
  created_at: string;
}

interface InternshipCert {
  id: number;
  certificate_code: string;
  student_name: string;
  role_title: string;
  issuing_organisation: string;
  doc_type: string;
  duration: string;
  issue_date: string;
  authorized_signatory: string;
}

export function StudentInternshipSection() {
  const [apps, setApps] = useState<StudentApp[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [feedback, setFeedback] = useState<Feedback[]>([]);
  const [certs, setCerts] = useState<InternshipCert[]>([]);

  const [weekLabel, setWeekLabel] = useState("Week 1");
  const [summary, setSummary] = useState("");
  const [subUrl, setSubUrl] = useState("");
  const [msg, setMsg] = useState("");

  async function loadAll() {
    const [aRes, oRes, cRes] = await Promise.all([
      fetch("/api/internships/applications"),
      fetch("/api/internships/onboarding"),
      fetch("/api/internships/certificates"),
    ]);
    if (aRes.ok) setApps((await aRes.json()).applications || []);
    if (oRes.ok) {
      const oData = await oRes.json();
      setEnrollments(oData.enrollments || []);
      setTasks(oData.tasks || []);
      setSubmissions(oData.submissions || []);
      setFeedback(oData.feedback || []);
    }
    if (cRes.ok) setCerts((await cRes.json()).certificates || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  async function submitWeekly(enrollmentId: number, e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/internships/onboarding", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "submit_weekly",
        enrollment_id: enrollmentId,
        week_label: weekLabel,
        summary,
        submission_url: subUrl,
      }),
    });
    if (res.ok) {
      setSummary("");
      setSubUrl("");
      setMsg("Weekly progress report submitted.");
      loadAll();
    }
  }

  return (
    <div className="space-y-8">
      {/* My Internship Applications */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-[#4B16A8]" /> My Internship Applications
          </h2>
          <Link href="/internships" className="text-xs font-semibold text-[#4B16A8] hover:underline">
            Explore Internships
          </Link>
        </div>

        {apps.length === 0 ? (
          <div className="dvi-card p-6 text-sm text-[#697386]">
            You haven&apos;t submitted any internship applications yet. Visit{" "}
            <Link href="/internships" className="text-[#4B16A8] font-semibold underline">
              Dev Aashi × AlgoForce Internships
            </Link>{" "}
            to explore categories and apply.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {apps.map((app) => (
              <div key={app.id} className="dvi-card p-5 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#321078]">{app.application_code}</span>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#F7F8FC] border border-[#E8E9F0] text-[#4B16A8]">
                    {app.status}
                  </span>
                </div>
                <h3 className="text-base font-bold text-[#202033]">{app.preferred_role}</h3>
                <p className="text-xs text-[#697386]">
                  AlgoForce AI / Dev Aashi Programme • {app.preferred_mode} • Applied {app.created_at.slice(0, 10)}
                </p>
                {app.interview_info && (
                  <div className="p-2.5 rounded-lg bg-[#F7F8FC] border border-[#E8E9F0] text-xs text-[#321078]">
                    <strong>Interview:</strong> {app.interview_info}
                  </div>
                )}
                {app.applicant_message && (
                  <div className="p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-xs text-[#202033]">
                    <strong>Update:</strong> {app.applicant_message}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Active Internship Onboarding Dashboard */}
      {enrollments.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-[#D8A52B]" /> Internship Onboarding &amp; Progress
          </h2>
          {msg && (
            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
              {msg}
            </div>
          )}
          {enrollments.map((en) => (
            <div key={en.id} className="dvi-card p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-[#321078]">{en.role_title}</h3>
                  <p className="text-xs text-[#697386]">
                    Mentor: {en.supervisor_name} • Final Status: <strong>{en.final_status}</strong>
                  </p>
                </div>
                <span className="text-sm font-extrabold text-[#4B16A8]">{en.completion_pct}% Complete</span>
              </div>
              <p className="text-sm text-[#697386]">{en.objectives}</p>

              {tasks.filter((t) => t.enrollment_id === en.id).length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase text-[#321078]">Assigned Tasks</p>
                  {tasks
                    .filter((t) => t.enrollment_id === en.id)
                    .map((t) => (
                      <div key={t.id} className="p-3 rounded-lg bg-[#F7F8FC] border border-[#E8E9F0] flex justify-between text-xs">
                        <span className="font-semibold text-[#202033]">{t.title}</span>
                        <span className="text-[#697386]">{t.due_date || t.status}</span>
                      </div>
                    ))}
                </div>
              )}

              <form onSubmit={(e) => submitWeekly(en.id, e)} className="space-y-3 pt-3 border-t border-[#E8E9F0]">
                <p className="text-xs font-bold uppercase text-[#321078]">Submit Weekly Progress Report</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    required
                    value={weekLabel}
                    onChange={(e) => setWeekLabel(e.target.value)}
                    placeholder="Week Label (e.g. Week 1)"
                    className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-xs"
                  />
                  <input
                    type="url"
                    value={subUrl}
                    onChange={(e) => setSubUrl(e.target.value)}
                    placeholder="GitHub / Work Link (optional)"
                    className="sm:col-span-2 px-3 py-2 rounded-lg border border-[#E8E9F0] text-xs"
                  />
                </div>
                <textarea
                  required
                  rows={2}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Summary of completed tasks & learnings..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E8E9F0] text-xs"
                />
                <button type="submit" className="dvi-btn-primary px-4 py-2 text-xs inline-flex items-center gap-1.5">
                  <Send className="w-3.5 h-3.5" /> Submit Report
                </button>
              </form>

              {submissions.filter((s) => s.enrollment_id === en.id).length > 0 && (
                <div className="space-y-1.5 text-xs">
                  <p className="font-bold text-[#202033]">Submission History</p>
                  {submissions
                    .filter((s) => s.enrollment_id === en.id)
                    .map((s) => (
                      <div key={s.id} className="p-2.5 rounded-lg bg-[#F7F8FC] border border-[#E8E9F0] flex items-center justify-between">
                        <span>
                          <strong>{s.week_label}:</strong> {s.summary}
                        </span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      </div>
                    ))}
                </div>
              )}

              {feedback.length > 0 && (
                <div className="space-y-1.5 text-xs">
                  <p className="font-bold text-[#202033]">Mentor Feedback</p>
                  {feedback.map((f) => (
                    <div key={f.id} className="p-2.5 rounded-lg bg-purple-50 border border-purple-200 text-[#321078]">
                      {f.comment}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Internship Documents & Certificates */}
      {certs.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D8A52B]" /> Internship Documents &amp; Certificates
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certs.map((c) => (
              <div key={c.id} className="dvi-card p-5 space-y-2 border-2 border-[#4B16A8]/20">
                <span className="text-[11px] font-bold uppercase text-[#D8A52B]">{c.doc_type}</span>
                <h3 className="text-base font-bold text-[#321078]">{c.role_title}</h3>
                <p className="text-xs text-[#697386]">
                  Issued by: <strong>{c.issuing_organisation}</strong> • Duration: {c.duration}
                </p>
                <p className="text-xs text-[#697386]">
                  ID: <strong className="text-[#202033]">{c.certificate_code}</strong> • Signatory: {c.authorized_signatory}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
