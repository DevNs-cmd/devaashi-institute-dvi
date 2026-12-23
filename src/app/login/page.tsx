"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { LogIn, UserPlus } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [tab, setTab] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = tab === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        tab === "login" ? { email, password } : { name, email, phone, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Authentication failed.");
        return;
      }

      const role = data.user?.role;
      if (role === "admin") router.push("/admin");
      else if (role === "instructor") router.push("/instructor");
      else if (role === "partner_rep") router.push("/admin/internships");
      else router.push("/portal");
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[82vh] bg-[#F7F8FC] py-14 px-4 flex items-center justify-center">
      <div className="w-full max-w-md bg-white border border-[#E8E9F0] rounded-2xl p-8 shadow-sm space-y-6">
        <div className="text-center space-y-3">
          <img
            src="/images/brand/dvi-logo-full.jpeg"
            alt="Dev Aashi Institute"
            className="h-16 w-auto mx-auto object-contain"
          />
          <p className="text-xs text-[#697386]">
            Access your Student Learning Portal, Instructor Workspace, or Admin Console.
          </p>
        </div>

        <div className="grid grid-cols-2 rounded-xl bg-[#F7F8FC] border border-[#E8E9F0] p-1">
          <button
            type="button"
            onClick={() => {
              setTab("login");
              setError("");
            }}
            className={`py-2 rounded-lg text-xs font-bold ${
              tab === "login" ? "bg-[#4B16A8] text-white" : "text-[#697386]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setTab("register");
              setError("");
            }}
            className={`py-2 rounded-lg text-xs font-bold ${
              tab === "register" ? "bg-[#4B16A8] text-white" : "text-[#697386]"
            }`}
          >
            Student Register
          </button>
        </div>

        {error && (
          <div className="text-xs font-medium text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === "register" && (
            <>
              <div>
                <label className="block text-xs font-semibold text-[#202033] mb-1">Full Name</label>
                <input
                  required
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#202033] mb-1">Mobile Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit phone number"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-[#202033] mb-1">Email Address</label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@devaashi.edu.in"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#202033] mb-1">Password</label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm focus:outline-none focus:border-[#4B16A8]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full dvi-btn-primary py-3 text-sm inline-flex items-center justify-center gap-2"
          >
            {tab === "login" ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
            {loading ? "Please wait..." : tab === "login" ? "Sign In to Portal" : "Create Student Account"}
          </button>
        </form>

        {tab === "login" && (
          <div className="pt-4 border-t border-[#E8E9F0] space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#697386]">
              Demo Portal Accounts
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              <button
                type="button"
                onClick={() => {
                  setEmail("student@devaashi.edu.in");
                  setPassword("Student@2026");
                }}
                className="px-2 py-1.5 rounded-lg border border-[#E8E9F0] text-[11px] font-semibold text-[#321078] hover:bg-[#F7F8FC]"
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("instructor@devaashi.edu.in");
                  setPassword("Instructor@2026");
                }}
                className="px-2 py-1.5 rounded-lg border border-[#E8E9F0] text-[11px] font-semibold text-[#321078] hover:bg-[#F7F8FC]"
              >
                Instructor
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("partner@algoforceaii.com");
                  setPassword("Partner@2026");
                }}
                className="px-2 py-1.5 rounded-lg border border-[#E8E9F0] text-[11px] font-semibold text-[#321078] hover:bg-[#F7F8FC]"
              >
                Partner
              </button>
              <button
                type="button"
                onClick={() => {
                  setEmail("admin@devaashi.edu.in");
                  setPassword("Admin@2026");
                }}
                className="px-2 py-1.5 rounded-lg border border-[#E8E9F0] text-[11px] font-semibold text-[#321078] hover:bg-[#F7F8FC]"
              >
                Admin
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
