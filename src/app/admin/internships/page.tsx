"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Award, Briefcase, Download, FileCheck2, Search, Users } from "lucide-react";

const STATUSES = [
  "Submitted",
  "Under Review",
  "Shortlisted",
  "Interview Scheduled",
  "Selected",
  "Offer Issued",
  "Internship Started",
  "Completed",
  "Not Selected",
  "Withdrawn",
];

interface Opp {
  id: number;
  title: string;
  department: string;
  category_group: string;
  duration: string;
  work_mode: string;
  stipend_label: string;
  deadline: string;
  external_apply_url: string;
  published: boolean;
}

interface AppRow {
  id: number;
  application_code: string;
  full_name: string;
  email: string;
  phone: string;
  preferred_role: string;
  preferred_mode: string;
  skills: string;
  status: string;
  interview_info: string;
  applicant_message: string;
  created_at: string;
}

interface DocRow {
  id: number;
  application_id: number;
  doc_type: string;
  file_name: string;
}

interface OnboardRow {
  id: number;
  student_name: string;
  role_title: string;
  completion_pct: number;
  final_status: string;
}

export default function AdminInternshipsPage() {
  const [tab, setTab] = useState<"applications" | "opportunities" | "onboarding" | "certificates">("applications");
  const [opps, setOpps] = useState<Opp[]>([]);
  const [apps, setApps] = useState<AppRow[]>([]);
  const [docs, setDocs] = useState<DocRow[]>([]);
  const [onboards, setOnboards] = useState<OnboardRow[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [toast, setToast] = useState("");

  // Certificate form
  const [cName, setCName] = useState("");
  const [cRole, setCRole] = useState("");
  const [cOrg, setCOrg] = useState("Dev Aashi Institute");
  const [cDocType, setCDocType] = useState("Internship Completion Certificate");
  const [cDuration, setCDuration] = useState("3 months");
  const [cSignatory, setCSignatory] = useState("Programme Director");
  const [cPartnerAuth, setCPartnerAuth] = useState(false);

  async function loadAll() {
    const [oRes, aRes, obRes] = await Promise.all([
      fetch("/api/internships?all=1"),
      fetch("/api/internships/applications"),
      fetch("/api/internships/onboarding"),
    ]);
    if (oRes.ok) setOpps((await oRes.json()).opportunities || []);
    if (aRes.ok) {
      const aData = await aRes.json();
      setApps(aData.applications || []);
      setDocs(aData.documents || []);
    }
    if (obRes.ok) setOnboards((await obRes.json()).enrollments || []);
  }

  useEffect(() => {
    loadAll();
  }, []);

  function notify(m: string) {
    setToast(m);
    setTimeout(() => setToast(""), 3500);
  }

  async function togglePublish(opp: Opp) {
    await fetch("/api/internships", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: opp.id,
        published: !opp.published,
        status: !opp.published ? "Open" : "Awaiting Partner Approval",
      }),
    });
    notify(`${opp.title} ${!opp.published ? "published" : "unpublished"}.`);
    loadAll();
  }

  async function updateApp(id: number, status: string, interviewInfo: string, message: string, internalNote: string) {
    await fetch("/api/internships/applications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id,
        status,
        interview_info: interviewInfo,
        applicant_message: message,
        internal_note: internalNote || undefined,
      }),
    });
    notify("Application updated.");
    loadAll();
  }

  async function issueCert(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/internships/certificates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: cName,
        role_title: cRole,
        issuing_organisation: cOrg,
        doc_type: cDocType,
        duration: cDuration,
        authorized_signatory: cSignatory,
        authorized_by_partner: cPartnerAuth,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      notify(`Issued ${cDocType}: ${data.certificate_code}`);
      setCName("");
      setCRole("");
    } else {
      notify(data.error || "Failed to issue certificate.");
    }
  }

  const filteredApps = apps.filter((a) => {
    if (statusFilter !== "All" && a.status !== statusFilter) return false;
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        a.full_name.toLowerCase().includes(q) ||
        a.application_code.toLowerCase().includes(q) ||
        a.preferred_role.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="bg-[#F7F8FC] min-h-screen py-10">
      <div className="dvi-container space-y-6">
        <div className="rounded-2xl bg-[#321078] text-white p-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
              Dev Aashi × AlgoForce AI
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Internship Administration Console
            </h1>
          </div>
          <div className="flex items-center gap-3">
            {toast && (
              <span className="px-3 py-1.5 rounded-lg bg-[#D8A52B] text-[#202033] text-xs font-bold">
                {toast}
              </span>
            )}
            <Link href="/admin" className="px-4 py-2 rounded-lg bg-white/10 text-xs font-semibold hover:bg-white/20">
              Main Admin
            </Link>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {[
            { id: "applications", label: `Applications (${apps.length})`, icon: Users },
            { id: "opportunities", label: `Vacancies & Categories (${opps.length})`, icon: Briefcase },
            { id: "onboarding", label: `Active Interns (${onboards.length})`, icon: FileCheck2 },
            { id: "certificates", label: "Issue Internship Certificates", icon: Award },
          ].map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id as typeof tab)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 border ${
                  tab === t.id
                    ? "bg-[#4B16A8] text-white border-[#4B16A8]"
                    : "bg-white text-[#202033] border-[#E8E9F0]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        {tab === "applications" && (
          <div className="dvi-card p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-[#697386] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search ID, name, or role..."
                  className="w-full pl-9 pr-3 py-2 rounded-lg border border-[#E8E9F0] text-xs"
                />
              </div>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-xs bg-white font-semibold"
              >
                <option value="All">All Statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            {filteredApps.length === 0 ? (
              <p className="text-sm text-[#697386]">No matching applications found.</p>
            ) : (
              <div className="space-y-4">
                {filteredApps.map((app) => (
                  <ApplicationManagerRow
                    key={app.id}
                    app={app}
                    docs={docs.filter((d) => d.application_id === app.id)}
                    onSave={updateApp}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "opportunities" && (
          <div className="dvi-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#202033]">
              Approve &amp; Publish Internship Categories
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead className="bg-[#F7F8FC] border-b border-[#E8E9F0] uppercase text-[#697386]">
                  <tr>
                    <th className="px-4 py-3">Role</th>
                    <th className="px-4 py-3">Group</th>
                    <th className="px-4 py-3">Mode / Stipend</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E9F0]">
                  {opps.map((o) => (
                    <tr key={o.id}>
                      <td className="px-4 py-3 font-bold text-[#202033]">{o.title}</td>
                      <td className="px-4 py-3 text-[#697386]">{o.category_group}</td>
                      <td className="px-4 py-3">
                        {o.work_mode} • {o.stipend_label}
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => togglePublish(o)}
                          className={`px-3 py-1 rounded-lg font-bold ${
                            o.published
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-[#F7F8FC] border border-[#E8E9F0] text-[#321078]"
                          }`}
                        >
                          {o.published ? "Published (Click to Unpublish)" : "Approve & Publish"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "onboarding" && (
          <div className="dvi-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#202033]">Active Internship Enrollments</h2>
            {onboards.length === 0 ? (
              <p className="text-sm text-[#697386]">
                Enrollments are created automatically when an application moves to &ldquo;Offer Issued&rdquo; or &ldquo;Internship Started&rdquo;.
              </p>
            ) : (
              <div className="space-y-3">
                {onboards.map((ob) => (
                  <div key={ob.id} className="p-4 rounded-xl border border-[#E8E9F0] flex items-center justify-between">
                    <div>
                      <p className="font-bold text-[#321078]">{ob.student_name}</p>
                      <p className="text-xs text-[#697386]">{ob.role_title}</p>
                    </div>
                    <span className="text-xs font-bold text-[#4B16A8]">
                      {ob.completion_pct}% • {ob.final_status}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {tab === "certificates" && (
          <div className="dvi-card p-6 max-w-xl space-y-4">
            <h2 className="text-lg font-bold text-[#202033]">Issue Authorized Internship Document</h2>
            <form onSubmit={issueCert} className="space-y-3">
              <input
                required
                value={cName}
                onChange={(e) => setCName(e.target.value)}
                placeholder="Student Full Name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <input
                required
                value={cRole}
                onChange={(e) => setCRole(e.target.value)}
                placeholder="Internship Role (e.g. Web Development Intern)"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={cOrg}
                  onChange={(e) => setCOrg(e.target.value)}
                  className="px-3 py-2.5 rounded-lg border border-[#E8E9F0] text-xs bg-white font-semibold"
                >
                  <option value="Dev Aashi Institute">Issuer: Dev Aashi Institute</option>
                  <option value="AlgoForce AI">Issuer: AlgoForce AI</option>
                </select>
                <select
                  value={cDocType}
                  onChange={(e) => setCDocType(e.target.value)}
                  className="px-3 py-2.5 rounded-lg border border-[#E8E9F0] text-xs bg-white font-semibold"
                >
                  <option value="Internship Completion Certificate">Internship Completion Certificate</option>
                  <option value="Letter of Completion">Letter of Completion</option>
                  <option value="Letter of Recommendation">Letter of Recommendation</option>
                  <option value="Internship Participation Document">Internship Participation Document</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input
                  required
                  value={cDuration}
                  onChange={(e) => setCDuration(e.target.value)}
                  placeholder="Duration (e.g. 3 months)"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  value={cSignatory}
                  onChange={(e) => setCSignatory(e.target.value)}
                  placeholder="Authorized Signatory"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
              {cOrg === "AlgoForce AI" && (
                <label className="flex items-center gap-2 text-xs font-semibold text-[#321078] bg-[#F7F8FC] p-3 rounded-lg border border-[#E8E9F0]">
                  <input
                    type="checkbox"
                    checked={cPartnerAuth}
                    onChange={(e) => setCPartnerAuth(e.target.checked)}
                  />
                  Confirm explicit AlgoForce AI authorization for issuing this document
                </label>
              )}
              <button type="submit" className="dvi-btn-primary px-5 py-2.5 text-sm">
                Issue Authorized Document
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

function ApplicationManagerRow({
  app,
  docs,
  onSave,
}: {
  app: AppRow;
  docs: DocRow[];
  onSave: (id: number, status: string, interview: string, msg: string, note: string) => void;
}) {
  const [status, setStatus] = useState(app.status);
  const [interview, setInterview] = useState(app.interview_info || "");
  const [message, setMessage] = useState(app.applicant_message || "");
  const [note, setNote] = useState("");

  return (
    <div className="p-4 rounded-xl border border-[#E8E9F0] bg-[#F7F8FC] space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="text-xs font-bold text-[#321078]">{app.application_code}</span>
          <h3 className="text-sm font-bold text-[#202033]">
            {app.full_name} — {app.preferred_role} ({app.preferred_mode})
          </h3>
          <p className="text-xs text-[#697386]">
            {app.email} • {app.phone} • Skills: {app.skills}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {docs.map((d) => (
            <a
              key={d.id}
              href={`/api/internships/documents/${d.id}`}
              className="px-2.5 py-1 rounded-lg bg-white border border-[#E8E9F0] text-xs font-semibold text-[#4B16A8] inline-flex items-center gap-1"
            >
              <Download className="w-3 h-3" /> {d.doc_type}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-2.5 py-2 rounded-lg border border-[#E8E9F0] text-xs bg-white font-semibold"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <input
          value={interview}
          onChange={(e) => setInterview(e.target.value)}
          placeholder="Interview Date/Link (visible to student)"
          className="px-2.5 py-2 rounded-lg border border-[#E8E9F0] text-xs bg-white"
        />
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Message to applicant"
          className="px-2.5 py-2 rounded-lg border border-[#E8E9F0] text-xs bg-white"
        />
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Private reviewer note (hidden)"
          className="px-2.5 py-2 rounded-lg border border-[#E8E9F0] text-xs bg-white"
        />
      </div>

      <button
        type="button"
        onClick={() => onSave(app.id, status, interview, message, note)}
        className="dvi-btn-primary px-4 py-1.5 text-xs"
      >
        Save Update
      </button>
    </div>
  );
}
