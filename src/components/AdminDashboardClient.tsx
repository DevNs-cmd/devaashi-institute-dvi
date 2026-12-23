"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  Award,
  BookOpen,
  CheckCircle2,
  Mail,
  MessageSquareQuote,
  Settings,
  Users,
} from "lucide-react";

interface AdminCourse {
  id: number;
  slug: string;
  title: string;
  short_code: string;
  program_type: string;
  duration: string;
  fee_inr: number | null;
  fee_status: string;
  published: boolean;
}

interface Enquiry {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  course_slug: string;
  message: string;
  type: string;
  status: string;
  created_at: string;
}

interface Testimonial {
  id: number;
  student_name: string;
  course_title: string;
  quote: string;
  rating: number;
  verified: number;
}

interface Certificate {
  id: number;
  certificate_code: string;
  student_name: string;
  course_title: string;
  issue_date: string;
  grade: string;
  status: string;
}

export function AdminDashboardClient({ adminName }: { adminName: string }) {
  const [tab, setTab] = useState<"courses" | "enquiries" | "testimonials" | "certificates" | "settings">("courses");
  const [courses, setCourses] = useState<AdminCourse[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [certificates, setCertificates] = useState<Certificate[]>([]);
  const [students, setStudents] = useState<{ id: number; name: string; email: string }[]>([]);

  // Settings state
  const [stats, setStats] = useState({
    verified: false,
    students_trained: "",
    courses_offered: "22",
    placement_rate: "",
    years_established: "",
  });
  const [contact, setContact] = useState({
    verified: false,
    address: "",
    phone: "",
    email: "",
    hours: "",
  });

  // New testimonial form
  const [tName, setTName] = useState("");
  const [tCourse, setTCourse] = useState("");
  const [tQuote, setTQuote] = useState("");

  // New cert form
  const [cName, setCName] = useState("");
  const [cCourse, setCCourse] = useState("");
  const [cGrade, setCGrade] = useState("A+");

  // Enroll student
  const [enrollStudentId, setEnrollStudentId] = useState("");
  const [enrollCourseId, setEnrollCourseId] = useState("");

  const [toast, setToast] = useState("");

  async function loadAll() {
    const [cRes, eRes, tRes, certRes, oRes] = await Promise.all([
      fetch("/api/courses?all=1"),
      fetch("/api/enquiries"),
      fetch("/api/testimonials?all=1"),
      fetch("/api/certificates"),
      fetch("/api/admin/overview"),
    ]);

    if (cRes.ok) setCourses((await cRes.json()).courses || []);
    if (eRes.ok) setEnquiries((await eRes.json()).enquiries || []);
    if (tRes.ok) setTestimonials((await tRes.json()).testimonials || []);
    if (certRes.ok) setCertificates((await certRes.json()).certificates || []);
    if (oRes.ok) {
      const oData = await oRes.json();
      setStudents(oData.students || []);
      if (oData.settings?.verified_stats) setStats(oData.settings.verified_stats);
      if (oData.settings?.contact_info) setContact(oData.settings.contact_info);
    }
  }

  useEffect(() => {
    loadAll();
  }, []);

  function notify(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  }

  async function updateCourseFee(slug: string, feeStr: string, feeStatus: string) {
    const feeVal = feeStr.trim() === "" ? null : Number(feeStr);
    const res = await fetch(`/api/courses/${slug}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fee_inr: feeVal, fee_status: feeStatus }),
    });
    if (res.ok) {
      notify("Course fee & verification status updated.");
      loadAll();
    }
  }

  async function updateEnquiryStatus(id: number, status: string) {
    await fetch("/api/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    notify("Enquiry status updated.");
    loadAll();
  }

  async function addTestimonial(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: tName,
        course_title: tCourse,
        quote: tQuote,
        rating: 5,
        verified: true,
      }),
    });
    if (res.ok) {
      setTName("");
      setTCourse("");
      setTQuote("");
      notify("Verified testimonial published.");
      loadAll();
    }
  }

  async function toggleTestimonial(id: number, verified: boolean) {
    await fetch("/api/testimonials", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, verified }),
    });
    notify("Testimonial visibility updated.");
    loadAll();
  }

  async function issueCert(e: React.FormEvent) {
    e.preventDefault();
    const res = await fetch("/api/certificates", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        student_name: cName,
        course_title: cCourse,
        grade: cGrade,
      }),
    });
    const data = await res.json();
    if (res.ok) {
      setCName("");
      setCCourse("");
      notify(`Issued certificate ${data.certificate_code}`);
      loadAll();
    }
  }

  async function saveSettings(key: string, value: unknown) {
    await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_setting", key, value }),
    });
    notify("Institute settings saved.");
    loadAll();
  }

  async function enrollStudent(e: React.FormEvent) {
    e.preventDefault();
    if (!enrollStudentId || !enrollCourseId) return;
    await fetch("/api/admin/overview", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "enroll_student",
        student_id: Number(enrollStudentId),
        course_id: Number(enrollCourseId),
      }),
    });
    notify("Student enrolled successfully.");
  }

  return (
    <div className="bg-[#F7F8FC] min-h-screen py-10">
      <div className="dvi-container space-y-6">
        <div className="rounded-2xl bg-[#321078] text-white p-7 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
              Administrator Console
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Dev Aashi Institute — Admin Dashboard
            </h1>
            <p className="text-sm text-white/80">Signed in as {adminName}</p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/admin/internships"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              Manage Internships
            </Link>
            <Link
              href="/admin/partnership"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              Manage Partner
            </Link>
            {toast && (
              <div className="px-4 py-2 rounded-xl bg-[#D8A52B] text-[#202033] text-xs font-bold">
                {toast}
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "courses", label: `Courses & Fees (${courses.length})`, icon: BookOpen },
            { id: "enquiries", label: `Enquiries (${enquiries.length})`, icon: Mail },
            { id: "testimonials", label: `Testimonials (${testimonials.length})`, icon: MessageSquareQuote },
            { id: "certificates", label: `Certificates (${certificates.length})`, icon: Award },
            { id: "settings", label: "Institute Settings & Enrollments", icon: Settings },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id as typeof tab)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-2 border transition-colors ${
                  tab === item.id
                    ? "bg-[#4B16A8] text-white border-[#4B16A8]"
                    : "bg-white text-[#202033] border-[#E8E9F0] hover:border-[#4B16A8]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* TAB 1: COURSES & FEES */}
        {tab === "courses" && (
          <div className="dvi-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#202033]">
              Verify &amp; Manage Course Fees
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-[#F7F8FC] border-b border-[#E8E9F0] text-xs uppercase text-[#697386]">
                  <tr>
                    <th className="px-4 py-3">Programme</th>
                    <th className="px-4 py-3">Type</th>
                    <th className="px-4 py-3">Duration</th>
                    <th className="px-4 py-3">Fee (₹)</th>
                    <th className="px-4 py-3">Verification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E8E9F0]">
                  {courses.map((c) => (
                    <CourseFeeRow key={c.slug} course={c} onSave={updateCourseFee} />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 2: ENQUIRIES */}
        {tab === "enquiries" && (
          <div className="dvi-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#202033]">Admission &amp; Course Enquiries</h2>
            {enquiries.length === 0 ? (
              <p className="text-sm text-[#697386]">No enquiries received yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-[#F7F8FC] border-b border-[#E8E9F0] text-xs uppercase text-[#697386]">
                    <tr>
                      <th className="px-4 py-3">Applicant</th>
                      <th className="px-4 py-3">Course</th>
                      <th className="px-4 py-3">Message</th>
                      <th className="px-4 py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E8E9F0]">
                    {enquiries.map((eq) => (
                      <tr key={eq.id}>
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#202033]">{eq.full_name}</p>
                          <p className="text-xs text-[#697386]">
                            {eq.phone} • {eq.email}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-xs font-semibold text-[#321078]">
                          {eq.course_slug || "General"} ({eq.type})
                        </td>
                        <td className="px-4 py-3 text-xs text-[#697386] max-w-xs">{eq.message || "—"}</td>
                        <td className="px-4 py-3">
                          <select
                            value={eq.status}
                            onChange={(e) => updateEnquiryStatus(eq.id, e.target.value)}
                            className="text-xs border border-[#E8E9F0] rounded-lg px-2.5 py-1.5 bg-white font-semibold"
                          >
                            <option value="new">New</option>
                            <option value="contacted">Contacted</option>
                            <option value="enrolled">Enrolled</option>
                            <option value="archived">Archived</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* TAB 3: TESTIMONIALS */}
        {tab === "testimonials" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 dvi-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#202033]">Add Verified Testimonial</h2>
              <form onSubmit={addTestimonial} className="space-y-3">
                <input
                  required
                  value={tName}
                  onChange={(e) => setTName(e.target.value)}
                  placeholder="Student Name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  value={tCourse}
                  onChange={(e) => setTCourse(e.target.value)}
                  placeholder="Course Completed"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <textarea
                  required
                  rows={3}
                  value={tQuote}
                  onChange={(e) => setTQuote(e.target.value)}
                  placeholder="Verified student review..."
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <button type="submit" className="dvi-btn-primary px-5 py-2.5 text-sm">
                  Publish Verified Testimonial
                </button>
              </form>
            </div>
            <div className="lg:col-span-7 dvi-card p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#202033]">Manage Testimonials</h2>
              {testimonials.length === 0 ? (
                <p className="text-sm text-[#697386]">No testimonials in database yet.</p>
              ) : (
                testimonials.map((t) => (
                  <div key={t.id} className="p-4 rounded-xl border border-[#E8E9F0] flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-bold text-[#321078]">
                        {t.student_name} • <span className="font-normal text-[#697386]">{t.course_title}</span>
                      </p>
                      <p className="text-xs text-[#202033] mt-1">{t.quote}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleTestimonial(t.id, !t.verified)}
                      className={`px-3 py-1 rounded-lg text-xs font-bold shrink-0 ${
                        t.verified ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {t.verified ? "Verified" : "Unverified"}
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: CERTIFICATES */}
        {tab === "certificates" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 dvi-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#202033]">Issue New Certificate</h2>
              <form onSubmit={issueCert} className="space-y-3">
                <input
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="Student Name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  required
                  value={cCourse}
                  onChange={(e) => setCCourse(e.target.value)}
                  placeholder="Course / Diploma Title"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <select
                  value={cGrade}
                  onChange={(e) => setCGrade(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm bg-white"
                >
                  <option value="A+">Grade A+</option>
                  <option value="A">Grade A</option>
                  <option value="B+">Grade B+</option>
                </select>
                <button type="submit" className="dvi-btn-primary px-5 py-2.5 text-sm">
                  Issue Certificate
                </button>
              </form>
            </div>
            <div className="lg:col-span-7 dvi-card p-6 space-y-3">
              <h2 className="text-lg font-bold text-[#202033]">Issued Certificates</h2>
              <div className="divide-y divide-[#E8E9F0]">
                {certificates.map((cert) => (
                  <div key={cert.id} className="py-3 flex items-center justify-between text-sm">
                    <div>
                      <p className="font-bold text-[#321078]">{cert.certificate_code}</p>
                      <p className="text-xs text-[#697386]">
                        {cert.student_name} — {cert.course_title} (Grade {cert.grade})
                      </p>
                    </div>
                    <span className="text-xs font-bold uppercase text-emerald-700">{cert.status}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 5: SETTINGS & ENROLLMENTS */}
        {tab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="dvi-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#202033]">Verified Institute Statistics</h2>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#321078]">
                <input
                  type="checkbox"
                  checked={stats.verified}
                  onChange={(e) => setStats({ ...stats, verified: e.target.checked })}
                />
                Publish verified numbers on Homepage &amp; Placements
              </label>
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={stats.students_trained}
                  onChange={(e) => setStats({ ...stats, students_trained: e.target.value })}
                  placeholder="Students Trained (e.g. 500+)"
                  className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={stats.courses_offered}
                  onChange={(e) => setStats({ ...stats, courses_offered: e.target.value })}
                  placeholder="Courses Offered"
                  className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={stats.years_established}
                  onChange={(e) => setStats({ ...stats, years_established: e.target.value })}
                  placeholder="Years Established"
                  className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={stats.placement_rate}
                  onChange={(e) => setStats({ ...stats, placement_rate: e.target.value })}
                  placeholder="Verified Placement Rate"
                  className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => saveSettings("verified_stats", stats)}
                className="dvi-btn-primary px-5 py-2 text-xs"
              >
                Save Statistics
              </button>
            </div>

            <div className="dvi-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#202033]">Verified Contact Details</h2>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#321078]">
                <input
                  type="checkbox"
                  checked={contact.verified}
                  onChange={(e) => setContact({ ...contact, verified: e.target.checked })}
                />
                Mark Contact Details as Verified
              </label>
              <input
                value={contact.address}
                onChange={(e) => setContact({ ...contact, address: e.target.value })}
                placeholder="Official Campus Address"
                className="w-full px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={contact.phone}
                  onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                  placeholder="Official Phone"
                  className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
                />
                <input
                  value={contact.email}
                  onChange={(e) => setContact({ ...contact, email: e.target.value })}
                  placeholder="Official Email"
                  className="px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
                />
              </div>
              <input
                value={contact.hours}
                onChange={(e) => setContact({ ...contact, hours: e.target.value })}
                placeholder="Institute Hours"
                className="w-full px-3 py-2 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <button
                type="button"
                onClick={() => saveSettings("contact_info", contact)}
                className="dvi-btn-primary px-5 py-2 text-xs"
              >
                Save Contact Info
              </button>
            </div>

            <div className="dvi-card p-6 space-y-4 lg:col-span-2">
              <h2 className="text-lg font-bold text-[#202033] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#4B16A8]" /> Enroll Student into Course
              </h2>
              <form onSubmit={enrollStudent} className="flex flex-wrap gap-3">
                <select
                  required
                  value={enrollStudentId}
                  onChange={(e) => setEnrollStudentId(e.target.value)}
                  className="px-3.5 py-2 rounded-lg border border-[#E8E9F0] text-sm bg-white"
                >
                  <option value="">Select Student...</option>
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.email})
                    </option>
                  ))}
                </select>
                <select
                  required
                  value={enrollCourseId}
                  onChange={(e) => setEnrollCourseId(e.target.value)}
                  className="px-3.5 py-2 rounded-lg border border-[#E8E9F0] text-sm bg-white"
                >
                  <option value="">Select Course...</option>
                  {courses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.title}
                    </option>
                  ))}
                </select>
                <button type="submit" className="dvi-btn-primary px-5 py-2 text-xs">
                  Enroll Student
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function CourseFeeRow({
  course,
  onSave,
}: {
  course: AdminCourse;
  onSave: (slug: string, feeStr: string, status: string) => void;
}) {
  const [fee, setFee] = useState(course.fee_inr !== null ? String(course.fee_inr) : "");
  const [status, setStatus] = useState(course.fee_status);

  return (
    <tr>
      <td className="px-4 py-3 font-semibold text-[#202033]">{course.title}</td>
      <td className="px-4 py-3 text-xs uppercase text-[#697386]">{course.program_type}</td>
      <td className="px-4 py-3 text-xs">{course.duration}</td>
      <td className="px-4 py-3">
        <input
          type="number"
          value={fee}
          onChange={(e) => setFee(e.target.value)}
          placeholder="Pending"
          className="w-28 px-2.5 py-1.5 rounded-lg border border-[#E8E9F0] text-xs"
        />
      </td>
      <td className="px-4 py-3 flex items-center gap-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="px-2.5 py-1.5 rounded-lg border border-[#E8E9F0] text-xs bg-white"
        >
          <option value="poster_listed">Poster-Listed</option>
          <option value="verified">Verified</option>
          <option value="pending_verification">Pending Verification</option>
        </select>
        <button
          type="button"
          onClick={() => onSave(course.slug, fee, status)}
          className="dvi-btn-primary px-3 py-1.5 text-xs inline-flex items-center gap-1"
        >
          <CheckCircle2 className="w-3 h-3" /> Save
        </button>
      </td>
    </tr>
  );
}
