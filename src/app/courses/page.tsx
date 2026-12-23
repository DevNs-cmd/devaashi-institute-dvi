import { getAllCourses } from "@/lib/courses";
import { CoursesCatalogClient } from "@/components/CoursesCatalogClient";
import { Info } from "lucide-react";

export const dynamic = "force-dynamic";

export default function CoursesPage() {
  const courses = getAllCourses(false);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Academic Catalogue
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            Courses &amp; Diploma Programmes
          </h1>
          <p className="text-[#697386] max-w-2xl">
            Explore our 13 individual computer courses and 9 specialized diploma programmes. Every course includes hands-on lab sessions, structured modules, and verified certification.
          </p>
          <div className="inline-flex items-center gap-2 text-xs text-[#321078] bg-white border border-[#E8E9F0] rounded-xl px-4 py-2.5">
            <Info className="w-4 h-4 text-[#4B16A8] shrink-0" />
            <span>
              Individual course fees reflect poster-listed rates; diploma fees marked “Pending Verification” are editable and published by the Institute Administrator.
            </span>
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="dvi-container">
          <CoursesCatalogClient courses={courses} />
        </div>
      </section>
    </div>
  );
}
