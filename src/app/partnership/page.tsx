import Link from "next/link";
import { ArrowRight, Award, BookOpen, Briefcase, CheckCircle2, Cpu, ExternalLink, Rocket, Terminal } from "lucide-react";
import { getPrimaryPartner } from "@/lib/partnership";

export const dynamic = "force-dynamic";

export default function PartnershipPage() {
  const partner = getPrimaryPartner();

  const timeline = [
    { step: "01", title: "LEARN", desc: "Structured classroom & Learning Hub foundations", icon: BookOpen },
    { step: "02", title: "PRACTICE", desc: "Hands-on lab drills & interactive coding", icon: Terminal },
    { step: "03", title: "BUILD", desc: "Real-world portfolio & capstone projects", icon: Cpu },
    { step: "04", title: "APPLY", desc: "Explore approved internship pathways", icon: Briefcase },
    { step: "05", title: "GROW", desc: "Mentorship, assessment & career readiness", icon: Rocket },
  ];

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-16">
        <div className="dvi-container space-y-6 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            A Partnership Built for the Future
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#202033]">
            From Learning Skills to Building Real Solutions.
          </h1>
          <p className="text-base text-[#697386] max-w-2xl mx-auto leading-relaxed">
            Devaashi Institute and AlgoForce AI bring together computer education and technology expertise to create a learning ecosystem focused on practical knowledge, innovation and professional development.
          </p>

          {/* Dual-Brand Lockup */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6">
            <div className="bg-white rounded-2xl border border-[#E8E9F0] px-5 py-3 shadow-xs">
              <img
                src="/images/brand/dvi-logo-full.jpeg"
                alt="Dev Aashi Institute"
                className="h-12 w-auto object-contain"
              />
            </div>
            <span className="text-2xl font-extrabold text-[#D8A52B]">×</span>
            <a
              href={partner?.website || "https://www.algoforceaii.com/"}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl border border-[#E8E9F0] px-5 py-3 shadow-xs hover:border-[#4B16A8]"
            >
              <img
                src={partner?.logo_url || "/images/brand/algoforce-logo.jpg"}
                alt="AlgoForce AI"
                className="h-12 w-auto object-contain"
              />
            </a>
          </div>
        </div>
      </section>

      {/* Sections A & B: About Devaashi & About AlgoForce + Partner Profile */}
      <section className="py-16">
        <div className="dvi-container grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 dvi-card p-8 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
              Computer Education &amp; Skill Development Partner
            </span>
            <h2 className="text-2xl font-extrabold text-[#202033]">About Devaashi Institute</h2>
            <p className="text-sm text-[#697386] leading-relaxed">
              Devaashi Institute provides physical computer education and structured learning programmes across foundational and career-oriented digital skills.
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#202033]">
              {[
                "Physical computer education",
                "Structured learning programmes",
                "Computer fundamentals",
                "Programming (C, C++, Java, Python)",
                "Accounting & Tally Prime",
                "Graphic designing",
                "Web development",
                "Data analytics",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-6 dvi-card p-8 space-y-5 border-2 border-[#4B16A8]/15">
            <div className="flex items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
                  Official Technology &amp; Internship Partner
                </span>
                <h2 className="text-2xl font-extrabold text-[#202033] mt-1">
                  {partner?.name || "AlgoForce AI"}
                </h2>
              </div>
              <img
                src={partner?.logo_url || "/images/brand/algoforce-logo.jpg"}
                alt="AlgoForce AI"
                className="h-11 w-auto object-contain bg-white rounded-lg p-1 border border-[#E8E9F0]"
              />
            </div>
            <p className="text-sm text-[#697386] leading-relaxed">
              {partner?.description ||
                "AlgoForce AI is a technology company working across software engineering, AI, automation, enterprise solutions, technology consulting and managed services."}
            </p>
            <div className="grid grid-cols-2 gap-2 text-xs font-semibold text-[#321078]">
              {(partner?.page_content?.capabilities || [
                "Technology consulting",
                "Software engineering",
                "AI and automation",
                "Enterprise solutions",
                "Managed services",
                "Products and research",
              ]).map((cap) => (
                <div key={cap} className="px-3 py-2 rounded-lg bg-[#F7F8FC] border border-[#E8E9F0]">
                  • {cap}
                </div>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={partner?.website || "https://www.algoforceaii.com/"}
                target="_blank"
                rel="noopener noreferrer"
                className="dvi-btn-primary px-5 py-2.5 text-xs inline-flex items-center gap-1.5"
              >
                Visit Official Website <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <Link href="/internships" className="dvi-btn-outline px-5 py-2.5 text-xs">
                Explore Internships
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Sections C & D: Objectives & Benefits */}
      <section className="py-16 bg-[#F7F8FC] border-y border-[#E8E9F0]">
        <div className="dvi-container grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E8E9F0] rounded-2xl p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#321078]">Partnership Objectives</h2>
            <ul className="space-y-2.5 text-sm text-[#697386]">
              {[
                "Connect education with practical technology",
                "Introduce students to industry-oriented projects",
                "Encourage innovation and problem-solving",
                "Develop professional and technical skills",
                "Provide information about eligible internship opportunities",
                "Promote continuous learning",
              ].map((obj) => (
                <li key={obj} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
                  <span>{obj}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-[#E8E9F0] rounded-2xl p-8 space-y-4">
            <h2 className="text-xl font-extrabold text-[#321078]">
              Student Benefits <span className="text-xs font-normal text-[#697386]">(subject to programme availability)</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-[#697386]">
              {[
                "Structured technical learning",
                "Practical project exposure",
                "Portfolio development",
                "Career awareness",
                "Internship application opportunities",
                "Professional development",
              ].map((ben) => (
                <li key={ben} className="flex items-start gap-2.5">
                  <Award className="w-4 h-4 text-[#D8A52B] shrink-0 mt-0.5" />
                  <span>{ben}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section E: Partnership Workflow Timeline */}
      <section className="py-16 bg-white">
        <div className="dvi-container space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
              Ecosystem Pathway
            </span>
            <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
              LEARN → PRACTICE → BUILD → APPLY → GROW
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {timeline.map((t) => {
              const Icon = t.icon;
              return (
                <div key={t.step} className="dvi-card p-5 text-center space-y-2">
                  <span className="text-[11px] font-extrabold text-[#D8A52B]">STEP {t.step}</span>
                  <div className="w-11 h-11 mx-auto rounded-xl bg-[#321078] text-white flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#202033]">{t.title}</h3>
                  <p className="text-xs text-[#697386]">{t.desc}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center pt-4">
            <Link href="/internships" className="dvi-btn-primary px-7 py-3.5 text-sm inline-flex items-center gap-2">
              Go to Internship Programme <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
