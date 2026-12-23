import { getCurrentUser } from "@/lib/auth";
import { getInternshipOpportunities, getPrimaryPartner } from "@/lib/partnership";
import { InternshipsClient } from "@/components/InternshipsClient";

export const dynamic = "force-dynamic";

export default async function InternshipsPage() {
  const user = await getCurrentUser();
  const partner = getPrimaryPartner();
  const publishedOpps = getInternshipOpportunities(false);
  const allCats = getInternshipOpportunities(true);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-16">
        <div className="dvi-container space-y-6 text-center max-w-4xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            DEV AASHI × ALGOFORCE INTERNSHIP PROGRAMME
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#202033]">
            Your Learning Is Just the Beginning.
          </h1>
          <p className="text-base text-[#697386] max-w-2xl mx-auto">
            Take your skills beyond the classroom. Explore internship opportunities, develop practical experience and prepare for professional technology careers.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <img
              src="/images/brand/dvi-logo-mark.jpeg"
              alt="Dev Aashi Institute"
              className="h-10 w-auto object-contain bg-white rounded-xl px-3 py-1.5 border border-[#E8E9F0]"
            />
            <span className="text-xl font-bold text-[#D8A52B]">×</span>
            <img
              src={partner?.logo_url || "/images/brand/algoforce-logo.jpg"}
              alt="AlgoForce AI"
              className="h-10 w-auto object-contain bg-white rounded-xl px-3 py-1.5 border border-[#E8E9F0]"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <a href="#apply" className="dvi-btn-primary px-6 py-3 text-sm">
              Apply Now
            </a>
            <a href="#opportunities" className="dvi-btn-outline px-6 py-3 text-sm">
              Explore Opportunities
            </a>
          </div>
          <p className="text-[11px] text-[#697386]">
            Participation is subject to eligibility, approved vacancies, and formal selection. No guaranteed internships, stipends, or placements are promised.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container">
          <InternshipsClient
            opportunities={publishedOpps}
            allCategories={allCats}
            partnerWebsite={partner?.website || "https://www.algoforceaii.com/"}
            userEmail={user?.email}
            userName={user?.name}
          />
        </div>
      </section>
    </div>
  );
}
