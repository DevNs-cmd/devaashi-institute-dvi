import { getAllCourses } from "@/lib/courses";
import { EnquiryForm } from "@/components/EnquiryForm";
import { CheckCircle2, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdmissionPage({
  searchParams,
}: {
  searchParams: Promise<{ course?: string }>;
}) {
  const params = await searchParams;
  const courses = getAllCourses(false);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Admissions
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            Apply for Admission
          </h1>
          <p className="text-[#697386] max-w-2xl">
            Submit your admission interest below. Our academic team will confirm batch availability, verified fees, and classroom schedule.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="dvi-card p-6 sm:p-8">
              <EnquiryForm
                defaultCourseSlug={params.course || ""}
                courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
                type="admission"
                title="Student Admission Application"
              />
            </div>
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="dvi-card p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#321078]">
                <ShieldCheck className="w-5 h-5 text-[#4B16A8]" /> Admission Process
              </div>
              <ul className="space-y-3 text-sm text-[#697386]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
                  <span>Submit your preferred course or diploma programme online.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
                  <span>Visit the Dev Aashi Institute campus or speak with our coordinator for batch timing.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
                  <span>Receive your Student Learning Portal credentials for online study notes, quizzes, and progress tracking.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
