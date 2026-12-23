"use client";

import React, { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";

interface EnquiryFormProps {
  defaultCourseSlug?: string;
  courses?: { slug: string; title: string }[];
  type?: "enquiry" | "admission";
  title?: string;
}

export function EnquiryForm({
  defaultCourseSlug = "",
  courses = [],
  type = "enquiry",
  title = "Admission & Course Enquiry",
}: EnquiryFormProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [courseSlug, setCourseSlug] = useState(defaultCourseSlug);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          course_slug: courseSlug,
          message,
          type,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not submit enquiry.");
      } else {
        setDone(true);
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Network error while submitting.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 text-center space-y-2">
        <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
        <h3 className="text-base font-bold text-[#202033]">Enquiry Received</h3>
        <p className="text-sm text-[#697386]">
          Thank you for contacting Dev Aashi Institute. Our academic team will reach out shortly.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="text-xs font-semibold text-[#4B16A8] underline pt-1"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {title && <h3 className="text-lg font-bold text-[#202033]">{title}</h3>}
      {error && (
        <div className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
          {error}
        </div>
      )}
      <div>
        <label className="block text-xs font-semibold text-[#202033] mb-1">Full Name *</label>
        <input
          required
          type="text"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          placeholder="Enter your full name"
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-[#202033] mb-1">Email *</label>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-[#202033] mb-1">Phone Number *</label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="10-digit mobile number"
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
          />
        </div>
      </div>
      {courses.length > 0 && (
        <div>
          <label className="block text-xs font-semibold text-[#202033] mb-1">Programme of Interest</label>
          <select
            value={courseSlug}
            onChange={(e) => setCourseSlug(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm bg-white focus:outline-none focus:border-[#4B16A8]"
          >
            <option value="">Select a course or diploma</option>
            {courses.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.title}
              </option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label className="block text-xs font-semibold text-[#202033] mb-1">Message / Preferred Batch</label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask about batch timings, syllabus, or admission..."
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="w-full dvi-btn-primary py-3 text-sm inline-flex items-center justify-center gap-2 disabled:opacity-60"
      >
        <Send className="w-4 h-4" />
        {submitting ? "Submitting..." : type === "admission" ? "Submit Admission Application" : "Send Enquiry"}
      </button>
    </form>
  );
}
