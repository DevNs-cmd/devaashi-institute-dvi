"use client";

import React, { useState } from "react";
import { X, ZoomIn } from "lucide-react";

const GALLERY_IMAGES = [
  {
    src: "/images/campus/lab-2.jpeg",
    title: "Computer Lab & Faculty Guidance",
    caption: "Students practicing at desktop workstations with faculty support and institute curriculum wall.",
  },
  {
    src: "/images/campus/lab-1.jpeg",
    title: "Hands-On Practical Session",
    caption: "Focused individual computer practice across programming and office applications.",
  },
  {
    src: "/images/campus/lab-3.jpeg",
    title: "Classroom & Training Environment",
    caption: "In-person classroom lab featuring Tally Prime with GST, Graphics, Python, SQL, and Web modules.",
  },
  {
    src: "/images/campus/lab-4.jpeg",
    title: "Project & Coding Lab",
    caption: "Dedicated workstations for project building, coding exercises, and exam preparation.",
  },
];

export default function CampusPage() {
  const [selected, setSelected] = useState<(typeof GALLERY_IMAGES)[0] | null>(null);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Physical Campus
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            Campus &amp; Institute Gallery
          </h1>
          <p className="text-[#697386] max-w-2xl">
            Authentic photographs from Dev Aashi Institute’s physical computer lab and classroom training sessions.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container grid grid-cols-1 md:grid-cols-2 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.src}
              onClick={() => setSelected(img)}
              className="dvi-card overflow-hidden cursor-pointer group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#F7F8FC]">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 right-3 p-2 rounded-full bg-white/90 text-[#321078] shadow-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  <ZoomIn className="w-4 h-4" />
                </div>
              </div>
              <div className="p-5">
                <h2 className="text-base font-bold text-[#202033]">{img.title}</h2>
                <p className="text-sm text-[#697386] mt-1">{img.caption}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-[#202033]/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#E8E9F0]">
              <h3 className="font-bold text-[#202033] text-sm">{selected.title}</h3>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1 text-[#697386] hover:text-[#202033]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <img
              src={selected.src}
              alt={selected.title}
              className="w-full max-h-[75vh] object-contain bg-[#F7F8FC]"
            />
            <p className="px-5 py-3 text-sm text-[#697386]">{selected.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
