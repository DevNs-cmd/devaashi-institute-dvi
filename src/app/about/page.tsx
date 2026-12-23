import Link from "next/link";
import { Award, CheckCircle2, GraduationCap, Laptop } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-16">
        <div className="dvi-container grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
              About Dev Aashi Institute
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
              Learn. Innovate. Lead.
            </h1>
            <p className="text-base text-[#697386] leading-relaxed">
              Dev Aashi Institute is a physical computer education and professional IT training institute dedicated to building practical, job-ready digital skills for students, graduates, and working professionals.
            </p>
            <p className="text-sm text-[#697386] leading-relaxed">
              From computer fundamentals, MS Office, and Tally Prime with GST to Graphic Designing, Web Development, C/C++/Java/Python Programming, and Data Analytics — every programme emphasizes hands-on lab practice and real-world project completion.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link href="/courses" className="dvi-btn-primary px-5 py-2.5 text-sm">
                Explore Courses
              </Link>
              <Link href="/campus" className="dvi-btn-outline px-5 py-2.5 text-sm">
                View Campus Lab
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl overflow-hidden border border-[#E8E9F0] shadow-md aspect-[4/3]">
              <img
                src="/images/campus/lab-3.jpeg"
                alt="Dev Aashi Institute Classroom"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="dvi-container grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="dvi-card p-6 space-y-3">
            <Laptop className="w-7 h-7 text-[#4B16A8]" />
            <h2 className="text-lg font-bold text-[#202033]">Practical First</h2>
            <p className="text-sm text-[#697386]">
              Students learn by doing — working directly on office suites, accounting ledgers, design canvases, and code editors.
            </p>
          </div>
          <div className="dvi-card p-6 space-y-3">
            <GraduationCap className="w-7 h-7 text-[#4B16A8]" />
            <h2 className="text-lg font-bold text-[#202033]">Structured Progression</h2>
            <p className="text-sm text-[#697386]">
              Clear beginner-to-advanced syllabuses paired with the Dev Aashi Learning Hub for continuous practice outside class hours.
            </p>
          </div>
          <div className="dvi-card p-6 space-y-3">
            <Award className="w-7 h-7 text-[#D8A52B]" />
            <h2 className="text-lg font-bold text-[#202033]">Credible Certification</h2>
            <p className="text-sm text-[#697386]">
              Certificates are awarded after practical evaluations and projects, and can be verified online using their unique Certificate ID.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-[#F7F8FC] border-t border-[#E8E9F0]">
        <div className="dvi-container max-w-3xl space-y-4">
          <h2 className="text-2xl font-extrabold text-[#202033]">Our Core Training Tracks</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              "Computer Fundamentals & Office Automation",
              "Accounting & Tally Prime with GST",
              "Graphic Designing (CorelDRAW, Photoshop, InDesign, Illustrator)",
              "Web Development (HTML, CSS, JavaScript, Responsive Design)",
              "Programming (C, C++, Java, Python)",
              "Data Analytics (Excel, SQL, Python, Pandas, NumPy)",
            ].map((track) => (
              <div
                key={track}
                className="bg-white border border-[#E8E9F0] rounded-xl p-4 flex items-center gap-2.5 text-sm font-medium text-[#202033]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#4B16A8] shrink-0" />
                <span>{track}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
