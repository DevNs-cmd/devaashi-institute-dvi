"use client";

import React, { useState, useEffect } from "react";
import { Award, CheckCircle2, Users } from "lucide-react";

interface Enrollment {
  id: number;
  student_id: number;
  student_name: string;
  student_email: string;
  course_title: string;
  status: string;
  progress_pct: number;
}

export function InstructorDashboardClient({ instructorName }: { instructorName: string }) {
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
  const [loading, setLoading] = useState(true);
  const [certStudent, setCertStudent] = useState("");
  const [certCourse, setCertCourse] = useState("");
  const [certGrade, setCertGrade] = useState("A");
  const [certMsg, setCertMsg] = useState("");

  async function loadData() {
    setLoading(true);
    const res = await fetch("/api/admin/overview");
    if (res.ok) {
      const data = await res.json();
      setEnrollments(data.enrollments || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadData();
  }, []);

  async function updateProgress(id: number, progress: number, status: string) {
    await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "update_enrollment",
        enrollment_id: id,
        progress_pct: progress,
        status,
      }),
    });
    loadData();
  }

  async function issueCertificate(e: React.FormEvent) {
    e.preventDefault();
    setCertMsg("");
    const res = await fetch("/api/certificates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: certStudent,
        course_title: certCourse,
        grade: certGrade,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setCertMsg(`Certificate issued: ${data.certificate_code}`);
      setCertStudent("");
      setCertCourse("");
    } else {
      setCertMsg(data.error || "Could not issue certificate.");
    }
  }

  return (
    <div className="bg-[#F7F8FC] min-h-screen py-10">
      <div className="dvi-container space-y-8">
        <div className="rounded-2xl bg-[#321078] text-white p-7">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
            Faculty Workspace
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
            Instructor Dashboard — {instructorName}
          </h1>
          <p className="text-sm text-white/80 mt-1">
            Track student course progress, mark completions, and issue academic certificates.
          </p>
        </div>

        {/* Student Progress Table */}
        <div className="dvi-card p-6 space-y-4">
          <h2 className="text-lg font-bold text-[#202033] flex items-center gap-2">
            <Users className="w-5 h-5 text-[#4B16A8]" /> Enrolled Students &amp; Progress
          </h2>
          {loading ? (
            <p className="text-sm text-[#697386]">Loading student enrollments...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F8FC] border-b border-[#E8E9F0] text-xs uppercase text-[#697386]">
                  <tr>
                    <th className="px-4 py-3">Student</th>
                    <th className="px-4 py-3">Course</th>
                    <th className="px-4 py-3">Progress</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E9F0]">
                  {enrollments.map((en) => (
                    <tr key={en.id}>
                      <td className="px-4 py-3">
                        <p className="font-semibold text-[#202033]">{en.student_name}</p>
                        <p className="text-xs text-[#697386]">{en.student_email}</p>
                      </td>
                      <td className="px-4 py-3 font-medium text-[#321078]">{en.course_title}</td>
                      <td className="px-4 py-3 font-bold">{en.progress_pct}%</td>
                      <td className="px-4 py-3 capitalize text-xs font-semibold">{en.status}</td>
                      <td className="px-4 py-3 flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateProgress(en.id, Math.min(100, en.progress_pct + 20), en.progress_pct + 20 >= 100 ? "completed" : "active")
                          }
                          className="dvi-btn-outline px-2.5 py-1 text-xs"
                        >
                          +20%
                        </button>
                        <button
                          type="button"
                          onClick={() => updateProgress(en.id, 100, "completed")}
                          className="dvi-btn-primary px-2.5 py-1 text-xs inline-flex items-center gap-1"
                        >
                          <CheckCircle2 className="w-3 h-3" /> Complete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Issue Certificate */}
        <div className="dvi-card p-6 max-w-xl space-y-4">
          <h2 className="text-lg font-bold text-[#202033] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D8A52B]" /> Issue Completion Certificate
          </h2>
          {certMsg && (
            <p className="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg p-2.5">
              {certMsg}
            </p>
          )}
          <form onSubmit={issueCertificate} className="space-y-3">
            <input
              required
              type="text"
              value={certStudent}
              onChange={(e) => setCertStudent(e.target.value)}
              placeholder="Student Full Name"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
            />
            <input
              required
              type="text"
              value={certCourse}
              onChange={(e) => setCertCourse(e.target.value)}
              placeholder="Course / Diploma Title"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
            />
            <select
              value={certGrade}
              onChange={(e) => setCertGrade(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm bg-white"
            >
              <option value="A+">Grade A+</option>
              <option value="A">Grade A</option>
              <option value="B+">Grade B+</option>
              <option value="B">Grade B</option>
            </select>
            <button type="submit" className="dvi-btn-primary px-5 py-2.5 text-sm">
              Generate &amp; Publish Certificate
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
