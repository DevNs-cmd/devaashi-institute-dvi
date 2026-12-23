import Link from "next/link";
import { Clock, ArrowRight, BookOpen, CheckCircle2, AlertCircle } from "lucide-react";
import type { CourseRecord } from "@/lib/course-utils";
import { formatCourseFee } from "@/lib/course-utils";

export function CourseCard({ course }: { course: CourseRecord }) {
  const fee = formatCourseFee(course);
  const keySkills = course.modules.flatMap((m) => m.topics).slice(0, 4);

  return (
    <div className="dvi-card p-6 flex flex-col justify-between h-full">
      <div>
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#F7F8FC] border border-[#E8E9F0]">
            <BookOpen className="w-4 h-4 text-[#4B16A8]" />
            <span className="text-xs font-bold text-[#321078] tracking-wide">
              {course.short_code}
            </span>
          </div>
          <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F7F8FC] text-[#697386] border border-[#E8E9F0]">
            {course.program_type === "diploma" ? "Diploma" : "Certificate"} • {course.level}
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#202033] mb-2 leading-snug">
          {course.title}
        </h3>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#697386] mb-3">
          <span className="inline-flex items-center gap-1 font-medium text-[#321078]">
            <Clock className="w-3.5 h-3.5 text-[#D8A52B]" />
            {course.duration}
          </span>
          <span>•</span>
          <span>{course.category}</span>
        </div>

        <p className="text-sm text-[#697386] leading-relaxed mb-4 line-clamp-3">
          {course.overview}
        </p>

        {keySkills.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-5">
            {keySkills.map((skill) => (
              <span
                key={skill}
                className="text-[11px] font-medium px-2.5 py-1 rounded-md bg-[#F7F8FC] text-[#202033] border border-[#E8E9F0]"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      <div className="pt-4 border-t border-[#E8E9F0] space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-sm font-bold text-[#321078]">{fee.label}</p>
            <p className="inline-flex items-center gap-1 text-[11px] text-[#697386]">
              {course.fee_status === "verified" ? (
                <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              ) : (
                <AlertCircle className="w-3 h-3 text-[#D8A52B]" />
              )}
              {fee.badge}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <Link
            href={`/courses/${course.slug}`}
            className="dvi-btn-outline px-3 py-2 text-xs text-center inline-flex items-center justify-center gap-1"
          >
            View Syllabus
          </Link>
          <Link
            href={`/admission?course=${course.slug}`}
            className="dvi-btn-primary px-3 py-2 text-xs text-center inline-flex items-center justify-center gap-1"
          >
            Enquire Now
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
