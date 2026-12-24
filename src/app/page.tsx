import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  FolderGit2,
  GraduationCap,
  Laptop,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
  Users,
} from "lucide-react";
import { getFeaturedCourses } from "@/lib/courses";
import { getInstituteSettings } from "@/lib/settings";
import { getPrimaryPartner, getIndustryProjects } from "@/lib/partnership";
import { getDb } from "@/lib/db";
import { CourseCard } from "@/components/CourseCard";
import { Briefcase, ExternalLink } from "lucide-react";

export const dynamic = "force-dynamic";

interface TestimonialRow {
  id: number;
  student_name: string;
  course_title: string;
  quote: string;
  rating: number;
}

export default function HomePage() {
  const featuredCourses = getFeaturedCourses();
  const { verified_stats } = getInstituteSettings();
  const partner = getPrimaryPartner();
  const showcaseProjects = getIndustryProjects().slice(0, 2);
  const db = getDb();
  const testimonials = db
    .prepare("SELECT id, student_name, course_title, quote, rating FROM testimonials WHERE verified = 1 ORDER BY id DESC LIMIT 6")
    .all() as unknown as TestimonialRow[];

  const highlights = [
    {
      title: "Practical Computer Education",
      desc: "Hands-on lab sessions on individual workstations rather than theory-only lectures.",
      icon: Laptop,
      stat: verified_stats.verified && verified_stats.students_trained ? verified_stats.students_trained : null,
      statLabel: "Students Trained",
    },
    {
      title: "Industry-Relevant Courses",
      desc: "Structured individual courses and career diplomas aligned with modern workplace skills.",
      icon: Layers,
      stat: verified_stats.verified && verified_stats.courses_offered ? verified_stats.courses_offered : null,
      statLabel: "Active Programmes",
    },
    {
      title: "Project-Based Learning",
      desc: "Every track culminates in practical assignments, portfolios, and real-world projects.",
      icon: FolderGit2,
      stat: verified_stats.verified && verified_stats.years_established ? verified_stats.years_established : null,
      statLabel: "Years of Excellence",
    },
    {
      title: "Student Certification",
      desc: "Verifiable Dev Aashi Institute completion certificates backed by practical assessments.",
      icon: Award,
      stat: verified_stats.verified && verified_stats.placement_rate ? verified_stats.placement_rate : null,
      statLabel: "Verified Placement Rate",
    },
  ];

  const whyChoose = [
    { title: "Practical Computer Training", desc: "Daily hands-on practice on dedicated lab computers." },
    { title: "Beginner-Friendly Teaching", desc: "Step-by-step guidance starting from absolute fundamentals." },
    { title: "Structured Course Material", desc: "Organized syllabuses paired with the Dev Aashi Learning Hub." },
    { title: "Real-World Assignments", desc: "Workplace documents, GST billing, designs, and coding tasks." },
    { title: "Project-Based Learning", desc: "Build tangible portfolios and capstone projects before graduation." },
    { title: "Assessments & Progress Tracking", desc: "Topic quizzes, practical lab exams, and portal progress tracking." },
    { title: "Completion Certificates", desc: "Official certificates with public online ID verification." },
    { title: "Physical Classroom Learning", desc: "In-person mentorship and doubt resolution at our campus." },
    { title: "Instructor Mentorship", desc: "Guided support from institute faculty (profiles verified by admin)." },
  ];

  const journeySteps = [
    { step: "01", title: "Learn", desc: "Classroom sessions + structured notes", icon: BookOpen },
    { step: "02", title: "Practice", desc: "Lab exercises & live code playground", icon: Terminal },
    { step: "03", title: "Build Projects", desc: "Real portfolios, apps & GST books", icon: Cpu },
    { step: "04", title: "Take Assessments", desc: "Module quizzes & practical tests", icon: CheckCircle2 },
    { step: "05", title: "Earn Certificate", desc: "Verified Dev Aashi credential", icon: Award },
  ];

  const hubPreview = [
    { name: "HTML, CSS & React", desc: "Semantic structure, CSS Grid & React Hooks", icon: Code2, href: "/learning-hub?subject=web-dev" },
    { name: "JavaScript", desc: "DOM manipulation, events, forms & async fetch", icon: Terminal, href: "/learning-hub?topic=js-dom-events" },
    { name: "Python, NumPy & TensorFlow", desc: "Core Python, arrays, Pandas & neural networks", icon: Cpu, href: "/learning-hub?topic=python-basics" },
    { name: "SQL & Oracle", desc: "Tables, queries, joins, views & schemas", icon: Database, href: "/learning-hub?subject=database" },
    { name: "Excel & Data Analytics", desc: "Formulas, Pivot Tables, NumPy & Power BI", icon: FileSpreadsheet, href: "/learning-hub?subject=data-analytics" },
    { name: "C, C++ & Java", desc: "Pointers, STL, OOP & core programming", icon: Layers, href: "/learning-hub?subject=programming" },
  ];

  const campusPhotos = [
    { src: "/images/campus/lab-2.jpeg", alt: "Dev Aashi Institute Computer Lab and Faculty" },
    { src: "/images/campus/lab-1.jpeg", alt: "Students practicing on desktop computers" },
    { src: "/images/campus/lab-3.jpeg", alt: "Classroom session with course curriculum banner" },
    { src: "/images/campus/lab-4.jpeg", alt: "Practical coding and office training lab" },
  ];

  return (
    <div>
      {/* SECTION 1: HERO */}
      <section className="relative overflow-hidden bg-white border-b border-[#E8E9F0]">
        <div className="dvi-container py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F7F8FC] border border-[#E8E9F0]">
              <img
                src="/images/brand/dvi-emblem.png"
                alt="DVi Emblem"
                className="w-5 h-5 object-contain"
              />
              <span className="text-xs font-bold tracking-wider text-[#321078] uppercase">
                Learn. Innovate. Lead.
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold text-[#202033] leading-[1.1]">
              Build Your Future with{" "}
              <span className="text-[#4B16A8]">Digital Skills.</span>
            </h1>

            <p className="text-lg font-medium text-[#321078] leading-relaxed">
              Learn. Innovate. Lead. Transform your ambitions into real-world computer and technology skills with Devaashi Institute.
            </p>

            <p className="text-base text-[#697386] leading-relaxed max-w-xl">
              From computer fundamentals and professional accounting to programming, web development and data analytics — develop practical skills for the digital world.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link
                href="/courses"
                className="dvi-btn-primary px-6 py-3.5 text-sm inline-flex items-center gap-2"
              >
                Explore Courses
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/learning-hub"
                className="dvi-btn-outline px-6 py-3.5 text-sm inline-flex items-center gap-2"
              >
                Learning Hub
              </Link>
              {/* Student Login temporarily commented out
              <Link
                href="/login"
                className="dvi-btn-outline px-6 py-3.5 text-sm inline-flex items-center gap-2"
              >
                Student Login
              </Link>
              */}
            </div>

            {/* Trust Indicators */}
            <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#697386]">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#4B16A8]" />
                Physical Computer Lab
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#D8A52B]" />
                Project-Based Curriculum
              </span>
              <span className="inline-flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-[#4B16A8]" />
                Verified Certification
              </span>
            </div>
          </div>

          {/* Right: Genuine Classroom Imagery */}
          <div className="lg:col-span-6">
            <div className="relative rounded-2xl border border-[#E8E9F0] bg-[#F7F8FC] p-3 shadow-lg">
              <div className="aspect-[4/3] overflow-hidden rounded-xl">
                <img
                  src="/images/campus/lab-2.jpeg"
                  alt="Dev Aashi Institute Computer Lab"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-3">
                <div className="rounded-lg bg-white border border-[#E8E9F0] p-3">
                  <p className="text-[11px] font-semibold text-[#697386] uppercase">Classroom</p>
                  <p className="text-sm font-bold text-[#321078] mt-0.5">Hands-On Lab</p>
                </div>
                <div className="rounded-lg bg-white border border-[#E8E9F0] p-3">
                  <p className="text-[11px] font-semibold text-[#697386] uppercase">Learning Hub</p>
                  <p className="text-sm font-bold text-[#321078] mt-0.5">Live Playground</p>
                </div>
                <div className="rounded-lg bg-white border border-[#E8E9F0] p-3">
                  <p className="text-[11px] font-semibold text-[#697386] uppercase">Credentials</p>
                  <p className="text-sm font-bold text-[#321078] mt-0.5">ID Verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: INSTITUTE HIGHLIGHTS */}
      <section className="bg-[#F7F8FC] py-16 border-b border-[#E8E9F0]">
        <div className="dvi-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="dvi-card p-6">
                  <div className="w-11 h-11 rounded-xl bg-[#4B16A8]/10 text-[#4B16A8] flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  {item.stat ? (
                    <div className="mb-2">
                      <span className="text-2xl font-extrabold text-[#321078]">{item.stat}</span>
                      <span className="ml-2 text-xs font-semibold text-[#D8A52B] uppercase">{item.statLabel}</span>
                    </div>
                  ) : null}
                  <h2 className="text-base font-bold text-[#202033] mb-1.5">{item.title}</h2>
                  <p className="text-sm text-[#697386] leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2B: OFFICIAL TECHNOLOGY & INTERNSHIP PARTNERSHIP */}
      {partner && partner.show_on_homepage && (
        <section className="py-20 bg-white border-b border-[#E8E9F0]">
          <div className="dvi-container space-y-12">
            {/* Dual-Brand Lockup */}
            <div className="rounded-3xl bg-[#F7F8FC] border border-[#E8E9F0] p-8 md:p-10 text-center space-y-5">
              <div className="flex flex-wrap items-center justify-center gap-6">
                <div className="bg-white rounded-2xl border border-[#E8E9F0] px-5 py-3 shadow-xs">
                  <img
                    src="/images/brand/dvi-logo-full.jpeg"
                    alt="Dev Aashi Institute"
                    className="h-12 w-auto object-contain"
                  />
                </div>
                <span className="text-2xl font-extrabold text-[#D8A52B]">×</span>
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white rounded-2xl border border-[#E8E9F0] px-5 py-3 shadow-xs hover:border-[#4B16A8] transition-colors"
                >
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="h-12 w-auto object-contain"
                  />
                </a>
              </div>

              <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#321078]">
                EDUCATION × TECHNOLOGY × INDUSTRY EXPOSURE
              </p>
              <p className="text-sm sm:text-base text-[#697386] max-w-3xl mx-auto">
                “Building future-ready professionals through structured computer education, practical technology learning and industry-oriented opportunities.”
              </p>

              <div className="pt-2 space-y-2">
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
                  Where Education Meets Real-World Technology
                </h2>
                <p className="text-sm sm:text-base text-[#697386] max-w-2xl mx-auto">
                  Devaashi Institute, in collaboration with AlgoForce AI, aims to connect computer education with practical technology exposure and career-oriented learning opportunities.
                </p>
              </div>
            </div>

            {/* 3 Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="dvi-card p-6 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#4B16A8]">
                  Technology Partnership
                </span>
                <h3 className="text-lg font-bold text-[#202033]">
                  Technology-backed learning experiences
                </h3>
                <ul className="space-y-1.5 text-sm text-[#697386]">
                  <li>• Software engineering</li>
                  <li>• Web development</li>
                  <li>• AI and automation</li>
                  <li>• Enterprise technology</li>
                  <li>• Database systems &amp; digital solutions</li>
                </ul>
              </div>

              <div className="dvi-card p-6 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
                  Internship Opportunities
                </span>
                <h3 className="text-lg font-bold text-[#202033]">
                  Learn beyond the classroom
                </h3>
                <p className="text-sm text-[#697386] leading-relaxed">
                  Explore an internship opportunities pathway where eligible students can review approved openings, submit applications, and undergo the formal selection process.
                </p>
              </div>

              <div className="dvi-card p-6 space-y-3">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#4B16A8]">
                  Industry-Oriented Projects
                </span>
                <h3 className="text-lg font-bold text-[#202033]">
                  Turn knowledge into practical skills
                </h3>
                <ul className="space-y-1.5 text-sm text-[#697386]">
                  <li>• Practical assignments &amp; portfolio projects</li>
                  <li>• Realistic business problem-solving exercises</li>
                  <li>• Guided project development</li>
                  <li>• Technology demonstrations</li>
                </ul>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <Link href="/internships" className="dvi-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2">
                <Briefcase className="w-4 h-4" /> Explore Internship Opportunities
              </Link>
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="dvi-btn-outline px-6 py-3 text-sm inline-flex items-center gap-2"
              >
                Explore Technology Partner <ExternalLink className="w-4 h-4" />
              </a>
              <Link href="/partnership" className="dvi-btn-gold px-6 py-3 text-sm inline-flex items-center gap-2">
                Learn More About the Collaboration
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3: EXPLORE OUR COURSES */}
      <section className="py-20 bg-white">
        <div className="dvi-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
                Academic Catalogue
              </span>
              <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
                Explore Our Courses
              </h2>
              <p className="text-[#697386] mt-2 max-w-2xl">
                Job-oriented individual courses and comprehensive diploma programmes taught through practical classroom sessions.
              </p>
            </div>
            <Link
              href="/courses"
              className="dvi-btn-outline px-5 py-2.5 text-sm inline-flex items-center gap-2 self-start"
            >
              View All 22 Programmes
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredCourses.map((course) => (
              <CourseCard key={course.slug} course={course} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: WHY CHOOSE DEVAASHI INSTITUTE? */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#E8E9F0]">
        <div className="dvi-container">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
              The Devaashi Advantage
            </span>
            <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
              Why Choose Devaashi Institute?
            </h2>
            <p className="text-[#697386] mt-2">
              Designed for clarity, discipline, and real-world competence — combining physical classroom mentorship with a modern digital learning portal.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {whyChoose.map((item) => (
              <div key={item.title} className="bg-white border border-[#E8E9F0] rounded-xl p-5 flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#4B16A8] shrink-0 mt-0.5" />
                <div>
                  <h3 className="text-sm font-bold text-[#202033]">{item.title}</h3>
                  <p className="text-xs text-[#697386] mt-1 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: LEARNING EXPERIENCE */}
      <section className="py-20 bg-white">
        <div className="dvi-container">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
              Structured Pedagogy
            </span>
            <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
              How You Master Skills Here
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {journeySteps.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.step} className="dvi-card p-5 text-center relative">
                  <div className="text-[11px] font-extrabold text-[#D8A52B] mb-2">
                    STEP {s.step}
                  </div>
                  <div className="w-11 h-11 mx-auto rounded-xl bg-[#321078] text-white flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-bold text-[#202033]">{s.title}</h3>
                  <p className="text-xs text-[#697386] mt-1">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6: LEARNING HUB PREVIEW */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#E8E9F0]">
        <div className="dvi-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
                Dev Aashi Learning Hub
              </span>
              <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
                Interactive Study Notes &amp; Code Playground
              </h2>
              <p className="text-[#697386] mt-2 max-w-2xl">
                Practice HTML, CSS, JavaScript, Python, SQL, Excel, and Tally Prime with structured tutorials, exercises, quizzes, and an interactive browser coding playground.
              </p>
            </div>
            <Link
              href="/learning-hub"
              className="dvi-btn-primary px-6 py-3 text-sm inline-flex items-center gap-2 self-start"
            >
              Start Learning
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {hubPreview.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className="dvi-card p-5 flex items-center gap-4 group"
                >
                  <div className="w-11 h-11 rounded-xl bg-[#4B16A8]/10 text-[#4B16A8] flex items-center justify-center shrink-0 group-hover:bg-[#4B16A8] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-[#202033] group-hover:text-[#4B16A8]">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#697386] mt-0.5">{item.desc}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#697386] group-hover:text-[#4B16A8]" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 6B: TECHNOLOGY EXPOSURE & PROJECT SHOWCASE */}
      <section className="py-20 bg-white border-b border-[#E8E9F0]">
        <div className="dvi-container space-y-16">
          <div className="space-y-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
                Technology Exposure
              </span>
              <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
                Explore the Technology Behind Tomorrow
              </h2>
              <p className="text-[#697386] mt-2">
                See how core Devaashi Institute courses connect to modern software engineering, AI automation, enterprise systems, and digital products.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {[
                {
                  area: "Software Engineering",
                  items: ["Websites & Web Applications", "APIs & Backend Systems", "Database Architecture"],
                  courses: "HTML/CSS/JS, Java, C++, Python, SQL",
                },
                {
                  area: "AI and Automation",
                  items: ["Artificial Intelligence", "Workflow Automation", "Intelligent Applications"],
                  courses: "Python Programming & Data Analytics",
                },
                {
                  area: "Enterprise Technology",
                  items: ["Business Applications", "System Integration", "Reporting Dashboards"],
                  courses: "Tally Prime with GST, Advanced Excel, SQL",
                },
                {
                  area: "Technology Products",
                  items: ["Practical Demonstrations", "Product Architecture", "Technology Research"],
                  courses: "Web Designing, DGD & DIT Diplomas",
                },
              ].map((tech) => (
                <div key={tech.area} className="dvi-card p-5 space-y-3">
                  <h3 className="text-base font-bold text-[#321078]">{tech.area}</h3>
                  <ul className="space-y-1 text-xs text-[#697386]">
                    {tech.items.map((i) => (
                      <li key={i}>• {i}</li>
                    ))}
                  </ul>
                  <p className="pt-2 border-t border-[#E8E9F0] text-[11px] font-semibold text-[#4B16A8]">
                    Connected Courses: {tech.courses}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {showcaseProjects.length > 0 && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
                    Student &amp; Guided Work
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#202033] mt-1">
                    From Classroom Projects to Technology Solutions
                  </h2>
                </div>
                <Link href="/projects" className="dvi-btn-outline px-5 py-2 text-xs self-start">
                  View All Projects
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {showcaseProjects.map((proj) => (
                  <div key={proj.slug} className="dvi-card p-6 space-y-3">
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F7F8FC] border border-[#E8E9F0] text-[#321078]">
                      {proj.project_type}
                    </span>
                    <h3 className="text-lg font-bold text-[#202033]">{proj.title}</h3>
                    <p className="text-sm text-[#697386]">{proj.description}</p>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.technologies.map((t) => (
                        <span key={t} className="text-[11px] font-medium px-2 py-0.5 rounded bg-[#F7F8FC] border border-[#E8E9F0]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 7: CAMPUS & INSTITUTE GALLERY */}
      <section className="py-20 bg-white">
        <div className="dvi-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
                Our Physical Campus
              </span>
              <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
                Campus &amp; Computer Lab Gallery
              </h2>
              <p className="text-[#697386] mt-2">
                Genuine photographs from Dev Aashi Institute classrooms and practical computer sessions.
              </p>
            </div>
            <Link href="/campus" className="dvi-btn-outline px-5 py-2.5 text-sm self-start">
              Explore Campus
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {campusPhotos.map((photo) => (
              <div
                key={photo.src}
                className="overflow-hidden rounded-2xl border border-[#E8E9F0] bg-[#F7F8FC] aspect-[4/3]"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: STUDENT TESTIMONIALS */}
      <section className="py-20 bg-[#F7F8FC] border-y border-[#E8E9F0]">
        <div className="dvi-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#4B16A8]">
                Verified Student Voices
              </span>
              <h2 className="text-3xl font-extrabold text-[#202033] mt-1.5">
                Student Testimonials
              </h2>
            </div>
          </div>

          {testimonials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((t) => (
                <div key={t.id} className="dvi-card p-6 space-y-3">
                  <div className="text-xs font-bold text-[#D8A52B]">
                    {"★".repeat(t.rating)}
                  </div>
                  <p className="text-sm text-[#202033] leading-relaxed">“{t.quote}”</p>
                  <div className="pt-2 border-t border-[#E8E9F0]">
                    <p className="text-sm font-bold text-[#321078]">{t.student_name}</p>
                    <p className="text-xs text-[#697386]">{t.course_title}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-[#E8E9F0] rounded-2xl p-8 text-center max-w-2xl mx-auto">
              <Users className="w-8 h-8 text-[#4B16A8] mx-auto mb-3" />
              <h3 className="text-base font-bold text-[#202033]">
                Verified Testimonials Only
              </h3>
              <p className="text-sm text-[#697386] mt-1.5">
                Dev Aashi Institute publishes only genuine, administrator-verified student reviews. No fabricated testimonials are displayed.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: ADMISSION CTA */}
      <section className="py-20 bg-white">
        <div className="dvi-container">
          <div className="rounded-3xl bg-[#321078] text-white p-10 md:p-14 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
                Admissions Open
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                Your Digital Journey Starts Here.
              </h2>
              <p className="text-white/80 text-base">
                Speak with our academic team to choose the right individual course or diploma programme for your career goals.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/admission"
                className="dvi-btn-gold px-7 py-3.5 text-sm inline-flex items-center gap-2"
              >
                Enquire About Admission
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/courses"
                className="px-6 py-3.5 rounded-[10px] border border-white/25 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
