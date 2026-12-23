import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  FileCheck2,
  FolderGit2,
  GraduationCap,
  Layers,
  Users,
} from "lucide-react";
import { formatCourseFee, getAllCourses, getCourseBySlug } from "@/lib/courses";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CourseCard } from "@/components/CourseCard";

export const dynamic = "force-dynamic";

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const fee = formatCourseFee(course);
  const allCourses = getAllCourses(false);
  const related = allCourses
    .filter((c) => c.slug !== course.slug && (c.category === course.category || c.program_type === course.program_type))
    .slice(0, 3);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-12">
        <div className="dvi-container space-y-5">
          <Link
            href="/courses"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B16A8] hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to All Courses
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#321078] text-white text-xs font-bold">
                  {course.short_code}
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#E8E9F0] text-xs font-semibold text-[#697386]">
                  {course.program_type === "diploma" ? "Diploma Programme" : "Individual Course"}
                </span>
                <span className="px-3 py-1 rounded-full bg-white border border-[#E8E9F0] text-xs font-semibold text-[#697386]">
                  {course.level} • {course.category}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
                {course.title}
              </h1>
              <p className="text-base text-[#697386] leading-relaxed">{course.overview}</p>
            </div>

            <div className="bg-white border border-[#E8E9F0] rounded-2xl p-5 min-w-[260px] space-y-3 shadow-xs">
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#697386] flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-[#D8A52B]" /> Duration
                </span>
                <span className="font-bold text-[#202033]">{course.duration}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[#697386]">Fee</span>
                <span className="font-bold text-[#321078]">{fee.label}</span>
              </div>
              <p className="text-[11px] text-[#697386] bg-[#F7F8FC] rounded-lg px-2.5 py-1.5 border border-[#E8E9F0]">
                Status: {fee.badge}
              </p>
              <a
                href="#enquire"
                className="block w-full dvi-btn-primary py-2.5 text-center text-sm"
              >
                Apply / Enquire Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-14">
        <div className="dvi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 space-y-10">
            {/* Who should join & Prerequisites */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="dvi-card p-6 space-y-2">
                <div className="flex items-center gap-2 text-[#321078] font-bold text-sm">
                  <Users className="w-4 h-4 text-[#4B16A8]" /> Who Should Join
                </div>
                <p className="text-sm text-[#697386] leading-relaxed">{course.who_should_join}</p>
              </div>
              <div className="dvi-card p-6 space-y-2">
                <div className="flex items-center gap-2 text-[#321078] font-bold text-sm">
                  <GraduationCap className="w-4 h-4 text-[#4B16A8]" /> Prerequisites
                </div>
                <p className="text-sm text-[#697386] leading-relaxed">{course.prerequisites}</p>
              </div>
            </div>

            {/* Learning Outcomes */}
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-[#4B16A8]" /> Learning Outcomes
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {course.learning_outcomes.map((outcome) => (
                  <div
                    key={outcome}
                    className="p-4 rounded-xl bg-[#F7F8FC] border border-[#E8E9F0] text-sm text-[#202033] flex items-start gap-2.5"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Detailed Module-wise Curriculum */}
            <div className="space-y-4">
              <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
                <Layers className="w-5 h-5 text-[#4B16A8]" /> Detailed Syllabus &amp; Modules
              </h2>
              <div className="space-y-4">
                {course.modules.map((mod, idx) => (
                  <div key={mod.title + idx} className="dvi-card p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <h3 className="text-base font-bold text-[#321078]">
                        Module {idx + 1}: {mod.title}
                      </h3>
                      {mod.semester && (
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#D8A52B]/15 text-[#202033]">
                          {mod.semester}
                        </span>
                      )}
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {mod.topics.map((topic) => (
                        <li
                          key={topic}
                          className="text-sm text-[#697386] flex items-center gap-2"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#4B16A8] shrink-0" />
                          <span>{topic}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Practical Assignments & Projects */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="dvi-card p-6 space-y-3">
                <h3 className="text-base font-bold text-[#202033] flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-[#4B16A8]" /> Practical Assignments
                </h3>
                <ul className="space-y-2 text-sm text-[#697386]">
                  {course.practical_assignments.map((a) => (
                    <li key={a} className="flex items-start gap-2">
                      <span className="text-[#D8A52B] font-bold">•</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="dvi-card p-6 space-y-3">
                <h3 className="text-base font-bold text-[#202033] flex items-center gap-2">
                  <FolderGit2 className="w-4 h-4 text-[#4B16A8]" /> Capstone Projects
                </h3>
                <ul className="space-y-2 text-sm text-[#697386]">
                  {course.projects.map((p) => (
                    <li key={p} className="flex items-start gap-2">
                      <span className="text-[#4B16A8] font-bold">•</span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Assessment & Certificate Eligibility */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[#F7F8FC] border border-[#E8E9F0] p-6 space-y-2">
                <h3 className="text-base font-bold text-[#202033] flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-[#4B16A8]" /> Assessment Structure
                </h3>
                <p className="text-sm text-[#697386] leading-relaxed">{course.assessment_structure}</p>
              </div>
              <div className="rounded-2xl bg-[#F7F8FC] border border-[#E8E9F0] p-6 space-y-2">
                <h3 className="text-base font-bold text-[#202033] flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#D8A52B]" /> Certificate Eligibility
                </h3>
                <p className="text-sm text-[#697386] leading-relaxed">{course.certificate_eligibility}</p>
              </div>
            </div>
          </div>

          {/* Right Sidebar: Admission Enquiry Form */}
          <div id="enquire" className="lg:col-span-4">
            <div className="sticky top-24 dvi-card p-6">
              <EnquiryForm
                defaultCourseSlug={course.slug}
                courses={allCourses.map((c) => ({ slug: c.slug, title: c.title }))}
                type="enquiry"
                title={`Enquire about ${course.short_code}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Courses */}
      {related.length > 0 && (
        <section className="py-16 bg-[#F7F8FC] border-t border-[#E8E9F0]">
          <div className="dvi-container">
            <h2 className="text-2xl font-extrabold text-[#202033] mb-6">Related Courses</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {related.map((c) => (
                <CourseCard key={c.slug} course={c} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
