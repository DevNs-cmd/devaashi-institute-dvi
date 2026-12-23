import Link from "next/link";
import { Briefcase, FileText, FolderGit2, ShieldCheck } from "lucide-react";
import { getInstituteSettings } from "@/lib/settings";

export const dynamic = "force-dynamic";

export default function PlacementsPage() {
  const { verified_stats } = getInstituteSettings();

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Career Readiness
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            Placements &amp; Career Support
          </h1>
          <p className="text-[#697386] max-w-2xl">
            Every Dev Aashi Institute programme is structured around practical workplace skills, project portfolios, and assessment readiness.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="dvi-card p-6 space-y-2.5">
              <FolderGit2 className="w-6 h-6 text-[#4B16A8]" />
              <h2 className="text-base font-bold text-[#202033]">Project Portfolios</h2>
              <p className="text-sm text-[#697386]">
                Students complete real assignments — websites, Python apps, Tally GST books, Excel dashboards, and design portfolios.
              </p>
            </div>
            <div className="dvi-card p-6 space-y-2.5">
              <FileText className="w-6 h-6 text-[#4B16A8]" />
              <h2 className="text-base font-bold text-[#202033]">Resume &amp; Typing Readiness</h2>
              <p className="text-sm text-[#697386]">
                Practical documentation, English typing speed drills, and structured assessment preparation for office and IT roles.
              </p>
            </div>
            <div className="dvi-card p-6 space-y-2.5">
              <Briefcase className="w-6 h-6 text-[#D8A52B]" />
              <h2 className="text-base font-bold text-[#202033]">Target Career Roles</h2>
              <p className="text-sm text-[#697386]">
                Computer Operator, MIS Executive, Tally/GST Accountant, Graphic Designer, Front-End Web Designer, and Junior Data Analyst.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E8E9F0] bg-[#F7F8FC] p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#321078] uppercase">
                <ShieldCheck className="w-4 h-4 text-[#4B16A8]" /> Verified Placement Records
              </div>
              {verified_stats.verified && verified_stats.placement_rate ? (
                <p className="text-lg font-bold text-[#202033]">
                  Verified Placement Rate: {verified_stats.placement_rate}
                </p>
              ) : (
                <p className="text-sm text-[#697386]">
                  Placement statistics are displayed only after formal verification by the Institute Administrator. We do not publish unverified placement percentages.
                </p>
              )}
            </div>
            <Link href="/admission" className="dvi-btn-primary px-6 py-3 text-sm shrink-0">
              Enquire About Programmes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
