"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

interface Partner {
  id: number;
  name: string;
  website: string;
  designation: string;
  description: string;
  published: number;
  show_on_homepage: number;
}

export default function AdminPartnershipPage() {
  const [partner, setPartner] = useState<Partner | null>(null);
  const [annTitle, setAnnTitle] = useState("");
  const [annBody, setAnnBody] = useState("");
  const [toast, setToast] = useState("");

  useEffect(() => {
    fetch("/api/partners")
      .then((r) => r.json())
      .then((d) => {
        if (d.partners?.[0]) setPartner(d.partners[0]);
      });
  }, []);

  async function savePartner(e: React.FormEvent) {
    e.preventDefault();
    if (!partner) return;
    await fetch("/api/partners", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "update_partner", ...partner }),
    });
    setToast("Partner profile updated.");
  }

  async function addAnnouncement(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/partners", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "add_announcement",
        partner_id: partner?.id || 1,
        title: annTitle,
        body: annBody,
      }),
    });
    setAnnTitle("");
    setAnnBody("");
    setToast("Partner announcement published.");
  }

  return (
    <div className="bg-[#F7F8FC] min-h-screen py-10">
      <div className="dvi-container space-y-6">
        <div className="rounded-2xl bg-[#321078] text-white p-7 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
              Partnership CMS
            </span>
            <h1 className="text-2xl font-extrabold mt-1">Manage Industry Partner</h1>
          </div>
          <Link href="/admin" className="px-4 py-2 rounded-lg bg-white/10 text-xs font-semibold">
            Back to Admin
          </Link>
        </div>

        {toast && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-700">
            {toast}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {partner && (
            <form onSubmit={savePartner} className="dvi-card p-6 space-y-4">
              <h2 className="text-lg font-bold text-[#202033]">Partner Profile</h2>
              <input
                value={partner.name}
                onChange={(e) => setPartner({ ...partner, name: e.target.value })}
                placeholder="Partner Name"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <input
                value={partner.website}
                onChange={(e) => setPartner({ ...partner, website: e.target.value })}
                placeholder="Website URL"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <input
                value={partner.designation}
                onChange={(e) => setPartner({ ...partner, designation: e.target.value })}
                placeholder="Partnership Designation"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <textarea
                rows={3}
                value={partner.description}
                onChange={(e) => setPartner({ ...partner, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
              />
              <div className="flex gap-4 text-xs font-semibold">
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(partner.published)}
                    onChange={(e) => setPartner({ ...partner, published: e.target.checked ? 1 : 0 })}
                  />
                  Published
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(partner.show_on_homepage)}
                    onChange={(e) =>
                      setPartner({ ...partner, show_on_homepage: e.target.checked ? 1 : 0 })
                    }
                  />
                  Show on Homepage
                </label>
              </div>
              <button type="submit" className="dvi-btn-primary px-5 py-2.5 text-sm">
                Save Partner Settings
              </button>
            </form>
          )}

          <form onSubmit={addAnnouncement} className="dvi-card p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#202033]">Post Partner Announcement</h2>
            <input
              required
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Announcement Title"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
            />
            <textarea
              required
              rows={4}
              value={annBody}
              onChange={(e) => setAnnBody(e.target.value)}
              placeholder="Announcement details..."
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E8E9F0] text-sm"
            />
            <button type="submit" className="dvi-btn-primary px-5 py-2.5 text-sm">
              Publish Announcement
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
