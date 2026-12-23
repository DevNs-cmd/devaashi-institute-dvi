"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  MapPin,
  Send,
  Upload,
  X,
} from "lucide-react";
import type { OpportunityRecord } from "@/lib/partnership";

export function InternshipsClient({
  opportunities,
  allCategories,
  partnerWebsite,
  userEmail,
  userName,
}: {
  opportunities: OpportunityRecord[];
  allCategories: OpportunityRecord[];
  partnerWebsite: string;
  userEmail?: string;
  userName?: string;
}) {
  const [selectedOpp, setSelectedOpp] = useState<OpportunityRecord | null>(null);
  const [preferredRole, setPreferredRole] = useState(
    opportunities[0]?.title || allCategories[0]?.title || "Web Development Intern"
  );
  const [selectedOppId, setSelectedOppId] = useState<string>(
    opportunities[0] ? String(opportunities[0].id) : ""
  );

  // Form states
  const [fullName, setFullName] = useState(userName || "");
  const [email, setEmail] = useState(userEmail || "");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [instituteName, setInstituteName] = useState("Dev Aashi Institute");
  const [qualification, setQualification] = useState("");
  const [devaashiCourse, setDevaashiCourse] = useState("");
  const [yearSem, setYearSem] = useState("");
  const [skills, setSkills] = useState("");
  const [preferredMode, setPreferredMode] = useState("Hybrid");
  const [availability, setAvailability] = useState("Immediate");
  const [startDate, setStartDate] = useState("");
  const [experience, setExperience] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [githubUrl, setGithubUrl] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [extraFile, setExtraFile] = useState<File | null>(null);
  const [decl1, setDecl1] = useState(false);
  const [decl2, setDecl2] = useState(false);
  const [decl3, setDecl3] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedCode, setSubmittedCode] = useState("");

  function startApply(opp: OpportunityRecord) {
    setPreferredRole(opp.title);
    setSelectedOppId(String(opp.id));
    setSelectedOpp(null);
    document.getElementById("apply")?.scrollIntoView({ behavior: "smooth" });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!decl1 || !decl2 || !decl3) {
      setError("Please accept all three programme declarations before submitting.");
      return;
    }
    setSubmitting(true);
    setError("");

    try {
      const fd = new FormData();
      if (selectedOppId) fd.append("opportunity_id", selectedOppId);
      fd.append("full_name", fullName);
      fd.append("email", email);
      fd.append("phone", phone);
      fd.append("dob", dob);
      fd.append("address", address);
      fd.append("institute_name", instituteName);
      fd.append("qualification", qualification);
      fd.append("devaashi_course", devaashiCourse);
      fd.append("year_semester", yearSem);
      fd.append("skills", skills);
      fd.append("preferred_role", preferredRole);
      fd.append("preferred_mode", preferredMode);
      fd.append("availability", availability);
      fd.append("start_date", startDate);
      fd.append("experience", experience);
      fd.append("portfolio_url", portfolioUrl);
      fd.append("linkedin_url", linkedinUrl);
      fd.append("github_url", githubUrl);
      fd.append("declaration_accepted", "true");
      if (resumeFile) fd.append("resume", resumeFile);
      if (extraFile) fd.append("additional_doc", extraFile);

      const res = await fetch("/api/internships/applications", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit application.");
      } else {
        setSubmittedCode(data.application_code);
      }
    } catch {
      setError("Network error while submitting application.");
    } finally {
      setSubmitting(false);
    }
  }

  const techCats = allCategories.filter((c) => c.category_group === "Technology");
  const bizCats = allCategories.filter((c) => c.category_group === "Business and Creative");

  return (
    <div className="space-y-16">
      {/* Published Vacancies */}
      <section id="opportunities" className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
              Approved Vacancies
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202033] mt-1">
              Open Internship Opportunities
            </h2>
          </div>
          <a
            href={partnerWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#4B16A8] inline-flex items-center gap-1 hover:underline"
          >
            AlgoForce AI Official Site <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {opportunities.length === 0 ? (
          <div className="rounded-2xl border border-[#E8E9F0] bg-[#F7F8FC] p-8 text-center space-y-2">
            <Briefcase className="w-8 h-8 text-[#4B16A8] mx-auto" />
            <h3 className="text-base font-bold text-[#202033]">
              No Active Vacancies Published Right Now
            </h3>
            <p className="text-sm text-[#697386] max-w-xl mx-auto">
              Vacancies are published only after formal approval by AlgoForce AI. You can browse the programme categories below or submit an internship interest application.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {opportunities.map((opp) => (
              <div key={opp.id} className="dvi-card p-6 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#321078] text-white">
                      {opp.department}
                    </span>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800">
                      {opp.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#202033]">{opp.title}</h3>
                  <p className="text-xs font-semibold text-[#4B16A8]">{opp.partner_name}</p>
                  <p className="text-sm text-[#697386]">{opp.short_description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {opp.required_skills.map((s) => (
                      <span key={s} className="text-[11px] px-2 py-0.5 rounded bg-[#F7F8FC] border border-[#E8E9F0]">
                        {s}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-[#697386] pt-2 border-t border-[#E8E9F0]">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-[#D8A52B]" /> {opp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#4B16A8]" /> {opp.work_mode}
                    </span>
                    <span>Stipend: <strong className="text-[#202033]">{opp.stipend_label}</strong></span>
                    {opp.deadline && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {opp.deadline}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedOpp(opp)}
                    className="dvi-btn-outline py-2 text-xs"
                  >
                    View Details
                  </button>
                  {opp.external_apply_url ? (
                    <a
                      href={opp.external_apply_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="dvi-btn-primary py-2 text-xs text-center inline-flex items-center justify-center gap-1"
                    >
                      Apply <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => startApply(opp)}
                      className="dvi-btn-primary py-2 text-xs"
                    >
                      Apply Now
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Programme Categories Catalogue */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Programme Categories
          </span>
          <h2 className="text-2xl font-extrabold text-[#202033] mt-1">
            Technology, Business &amp; Creative Tracks
          </h2>
          <p className="text-sm text-[#697386] mt-1">
            Categories managed by the Programme Administrator. Individual roles open for applications only when approved by AlgoForce AI.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="dvi-card p-6 space-y-4">
            <h3 className="text-base font-bold text-[#321078] uppercase tracking-wider">
              Technology Tracks ({techCats.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {techCats.map((c) => (
                <div
                  key={c.slug}
                  className="p-3 rounded-xl bg-[#F7F8FC] border border-[#E8E9F0] flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#202033]">{c.title}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      c.published ? "bg-emerald-100 text-emerald-800" : "bg-white text-[#697386] border border-[#E8E9F0]"
                    }`}
                  >
                    {c.published ? "Open" : "Category"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="dvi-card p-6 space-y-4">
            <h3 className="text-base font-bold text-[#321078] uppercase tracking-wider">
              Business &amp; Creative Tracks ({bizCats.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {bizCats.map((c) => (
                <div
                  key={c.slug}
                  className="p-3 rounded-xl bg-[#F7F8FC] border border-[#E8E9F0] flex items-center justify-between gap-2"
                >
                  <span className="text-xs font-semibold text-[#202033]">{c.title}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      c.published ? "bg-emerald-100 text-emerald-800" : "bg-white text-[#697386] border border-[#E8E9F0]"
                    }`}
                  >
                    {c.published ? "Open" : "Category"}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Online Application Form */}
      <section id="apply" className="dvi-card p-6 sm:p-10 space-y-6">
        <div className="space-y-1.5 border-b border-[#E8E9F0] pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
            Online Application Workflow
          </span>
          <h2 className="text-2xl font-extrabold text-[#202033]">
            Internship Application Form
          </h2>
          <p className="text-sm text-[#697386]">
            Complete all sections accurately. Selection is merit-based and subject to programme eligibility and partner review.
          </p>
        </div>

        {submittedCode ? (
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
            <h3 className="text-xl font-extrabold text-[#202033]">
              Application Submitted Successfully
            </h3>
            <p className="text-sm text-[#697386]">
              Your unique Application ID is{" "}
              <strong className="text-[#321078] text-base">{submittedCode}</strong>.
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <Link href="/portal" className="dvi-btn-primary px-5 py-2.5 text-xs">
                Track in Student Portal
              </Link>
              <button
                type="button"
                onClick={() => setSubmittedCode("")}
                className="dvi-btn-outline px-5 py-2.5 text-xs"
              >
                Submit Another Application
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8">
            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            {/* 1. Personal Information */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078]">
                1. Personal Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name *"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Mobile Number *"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  type="date"
                  value={dob}
                  onChange={(e) => setDob(e.target.value)}
                  title="Date of Birth (Optional)"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="City / Full Address"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
            </div>

            {/* 2. Education */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078]">
                2. Education
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input
                  required
                  value={instituteName}
                  onChange={(e) => setInstituteName(e.target.value)}
                  placeholder="Institute Name *"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  value={qualification}
                  onChange={(e) => setQualification(e.target.value)}
                  placeholder="Current Qualification (e.g. BCA, B.Com, 12th) *"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={devaashiCourse}
                  onChange={(e) => setDevaashiCourse(e.target.value)}
                  placeholder="Course Enrolled at Devaashi"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={yearSem}
                  onChange={(e) => setYearSem(e.target.value)}
                  placeholder="Year or Semester"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  value={skills}
                  onChange={(e) => setSkills(e.target.value)}
                  placeholder="Key Skills (e.g. HTML, CSS, Python, SQL, Excel) *"
                  className="sm:col-span-2 px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
            </div>

            {/* 3. Internship Preference */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078]">
                3. Internship Preference
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <select
                  value={preferredRole}
                  onChange={(e) => setPreferredRole(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm bg-white"
                >
                  {allCategories.map((c) => (
                    <option key={c.slug} value={c.title}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <select
                  value={preferredMode}
                  onChange={(e) => setPreferredMode(e.target.value)}
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm bg-white"
                >
                  <option value="Hybrid">Hybrid</option>
                  <option value="Remote">Remote</option>
                  <option value="On-site">On-site</option>
                </select>
                <input
                  required
                  value={availability}
                  onChange={(e) => setAvailability(e.target.value)}
                  placeholder="Availability (e.g. Full-time / Part-time) *"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  title="Preferred Start Date"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
              <textarea
                rows={2}
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                placeholder="Relevant projects or prior practical experience..."
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
            </div>

            {/* 4. Documents */}
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078]">
                4. Documents &amp; Profiles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  type="url"
                  value={portfolioUrl}
                  onChange={(e) => setPortfolioUrl(e.target.value)}
                  placeholder="Portfolio URL (optional)"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  type="url"
                  value={linkedinUrl}
                  onChange={(e) => setLinkedinUrl(e.target.value)}
                  placeholder="LinkedIn Profile URL (optional)"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="GitHub Profile URL (optional)"
                  className="px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-[#4B16A8]/40 bg-[#F7F8FC] cursor-pointer text-xs">
                  <Upload className="w-4 h-4 text-[#4B16A8] shrink-0" />
                  <span className="truncate">
                    {resumeFile ? `Resume: ${resumeFile.name}` : "Upload Resume (PDF/DOCX)"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
                <label className="flex items-center gap-3 p-3.5 rounded-xl border border-dashed border-[#E8E9F0] bg-[#F7F8FC] cursor-pointer text-xs">
                  <Upload className="w-4 h-4 text-[#697386] shrink-0" />
                  <span className="truncate">
                    {extraFile ? `Additional: ${extraFile.name}` : "Additional Document (Optional)"}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx,.png,.jpg"
                    onChange={(e) => setExtraFile(e.target.files?.[0] || null)}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            {/* 5. Declarations */}
            <div className="space-y-2.5 bg-[#F7F8FC] p-4 rounded-xl border border-[#E8E9F0] text-xs text-[#202033]">
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={decl1} onChange={(e) => setDecl1(e.target.checked)} className="mt-0.5" />
                <span>I confirm that all information provided in this application is accurate and true.</span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={decl2} onChange={(e) => setDecl2(e.target.checked)} className="mt-0.5" />
                <span>I consent to Dev Aashi Institute and AlgoForce AI processing my application details for internship evaluation.</span>
              </label>
              <label className="flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" checked={decl3} onChange={(e) => setDecl3(e.target.checked)} className="mt-0.5" />
                <span>I agree to the published programme terms and understand that selection is subject to formal review.</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="dvi-btn-primary px-7 py-3.5 text-sm inline-flex items-center gap-2 disabled:opacity-60"
            >
              <Send className="w-4 h-4" />
              {submitting ? "Submitting Application..." : "Submit Internship Application"}
            </button>
          </form>
        )}
      </section>

      {/* Opportunity Detail Modal */}
      {selectedOpp && (
        <div
          className="fixed inset-0 z-50 bg-[#202033]/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelectedOpp(null)}
        >
          <div
            className="max-w-lg w-full bg-white rounded-2xl p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#4B16A8] uppercase">{selectedOpp.partner_name}</p>
                <h3 className="text-xl font-extrabold text-[#202033]">{selectedOpp.title}</h3>
              </div>
              <button type="button" onClick={() => setSelectedOpp(null)}>
                <X className="w-5 h-5 text-[#697386]" />
              </button>
            </div>
            <p className="text-sm text-[#697386]">{selectedOpp.short_description}</p>
            <div className="text-xs space-y-1.5 bg-[#F7F8FC] p-4 rounded-xl border border-[#E8E9F0]">
              <p><strong>Eligibility:</strong> {selectedOpp.eligibility}</p>
              <p><strong>Duration:</strong> {selectedOpp.duration}</p>
              <p><strong>Work Mode:</strong> {selectedOpp.work_mode}</p>
              <p><strong>Stipend:</strong> {selectedOpp.stipend_label}</p>
              {selectedOpp.openings_count && <p><strong>Openings:</strong> {selectedOpp.openings_count}</p>}
              {selectedOpp.deadline && <p><strong>Deadline:</strong> {selectedOpp.deadline}</p>}
            </div>
            <button
              type="button"
              onClick={() => startApply(selectedOpp)}
              className="w-full dvi-btn-primary py-3 text-sm"
            >
              Proceed to Apply
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
