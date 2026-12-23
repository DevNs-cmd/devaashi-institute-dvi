import Link from "next/link";
import { getIndustryProjects } from "@/lib/partnership";
import { Calendar, ExternalLink, FolderGit2, User } from "lucide-react";

export const dynamic = "force-dynamic";

export default function ProjectsShowcasePage() {
  const projects = getIndustryProjects();

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Industry Project Showcase
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            From Classroom Projects to Technology Solutions
          </h1>
          <p className="text-[#697386] max-w-2xl">
            Guided classroom projects, student portfolios, and technology demonstrations built by learners at Dev Aashi Institute.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((p) => (
            <div key={p.slug} className="dvi-card overflow-hidden flex flex-col justify-between">
              <div>
                <div className="aspect-[16/9] bg-[#F7F8FC] overflow-hidden border-b border-[#E8E9F0]">
                  <img src={p.image_url} alt={p.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7F8FC] border border-[#E8E9F0] text-[#321078]">
                      {p.project_type}
                    </span>
                    {p.completion_date && (
                      <span className="text-xs text-[#697386] inline-flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {p.completion_date}
                      </span>
                    )}
                  </div>
                  <h2 className="text-xl font-bold text-[#202033]">{p.title}</h2>
                  <p className="text-sm text-[#697386] leading-relaxed">{p.description}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {p.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-[#F7F8FC] border border-[#E8E9F0] text-[#321078]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {p.learning_objectives.length > 0 && (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-[#202033] uppercase">Learning Objectives</p>
                      <ul className="text-xs text-[#697386] space-y-1">
                        {p.learning_objectives.map((obj) => (
                          <li key={obj}>• {obj}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 py-4 bg-[#F7F8FC] border-t border-[#E8E9F0] flex flex-wrap items-center justify-between gap-3 text-xs text-[#697386]">
                <span className="inline-flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-[#4B16A8]" /> {p.contributors}
                </span>
                {p.demo_url ? (
                  <a
                    href={p.demo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#4B16A8] inline-flex items-center gap-1 hover:underline"
                  >
                    Demo <ExternalLink className="w-3 h-3" />
                  </a>
                ) : (
                  <Link href="/courses" className="font-bold text-[#4B16A8] inline-flex items-center gap-1 hover:underline">
                    <FolderGit2 className="w-3.5 h-3.5" /> Explore Courses
                  </Link>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
