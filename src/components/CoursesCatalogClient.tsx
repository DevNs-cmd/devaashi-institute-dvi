"use client";

import React, { useState, useMemo } from "react";
import { Search, Filter, X } from "lucide-react";
import type { CourseRecord } from "@/lib/course-utils";
import { CourseCard } from "@/components/CourseCard";

const LEVELS = ["All", "Beginner", "Intermediate", "Advanced"];
const CATEGORIES = [
  "All",
  "Programming",
  "Accounting",
  "Office Productivity",
  "Graphics",
  "Web Development",
  "Data Analytics",
  "Computer Fundamentals",
];

export function CoursesCatalogClient({ courses }: { courses: CourseRecord[] }) {
  const [programType, setProgramType] = useState<"all" | "individual" | "diploma">("all");
  const [level, setLevel] = useState("All");
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (programType !== "all" && c.program_type !== programType) return false;
      if (level !== "All" && c.level !== level) return false;
      if (category !== "All" && c.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        const inTitle = c.title.toLowerCase().includes(q);
        const inOverview = c.overview.toLowerCase().includes(q);
        const inTopics = c.modules.some((m) =>
          m.topics.some((t) => t.toLowerCase().includes(q))
        );
        if (!inTitle && !inOverview && !inTopics) return false;
      }
      return true;
    });
  }, [courses, programType, level, category, query]);

  const resetFilters = () => {
    setProgramType("all");
    setLevel("All");
    setCategory("All");
    setQuery("");
  };

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div className="bg-[#F7F8FC] border border-[#E8E9F0] rounded-2xl p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Program type tabs */}
          <div className="inline-flex rounded-xl bg-white border border-[#E8E9F0] p-1 self-start">
            {[
              { id: "all", label: `All Programmes (${courses.length})` },
              {
                id: "individual",
                label: `Individual Courses (${courses.filter((c) => c.program_type === "individual").length})`,
              },
              {
                id: "diploma",
                label: `Diploma Programmes (${courses.filter((c) => c.program_type === "diploma").length})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProgramType(tab.id as "all" | "individual" | "diploma")}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  programType === tab.id
                    ? "bg-[#4B16A8] text-white"
                    : "text-[#697386] hover:text-[#202033]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#697386] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, Tally, DCA, Excel..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E8E9F0] bg-white text-sm focus:outline-none focus:border-[#4B16A8]"
            />
          </div>
        </div>

        {/* Category & Level pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#E8E9F0]">
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#321078] mr-1">
            <Filter className="w-3.5 h-3.5" /> Level:
          </span>
          {LEVELS.map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setLevel(lvl)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                level === lvl
                  ? "bg-[#321078] text-white border-[#321078]"
                  : "bg-white text-[#697386] border-[#E8E9F0] hover:border-[#4B16A8]"
              }`}
            >
              {lvl}
            </button>
          ))}

          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#321078] ml-2 mr-1">
            Track:
          </span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-medium border transition-colors ${
                category === cat
                  ? "bg-[#4B16A8] text-white border-[#4B16A8]"
                  : "bg-white text-[#697386] border-[#E8E9F0] hover:border-[#4B16A8]"
              }`}
            >
              {cat}
            </button>
          ))}

          {(programType !== "all" || level !== "All" || category !== "All" || query) && (
            <button
              type="button"
              onClick={resetFilters}
              className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#4B16A8] hover:underline"
            >
              <X className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 border border-[#E8E9F0] rounded-2xl bg-[#F7F8FC]">
          <p className="text-base font-bold text-[#202033]">No courses match your selected filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-3 dvi-btn-primary px-5 py-2 text-xs"
          >
            Show All Courses
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
