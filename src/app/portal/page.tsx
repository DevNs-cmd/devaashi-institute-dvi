import Link from "next/link";
import { redirect } from "next/navigation";
import { Award, Bookmark, BookOpen, CheckCircle2, Code2, ArrowRight } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { HUB_TOPICS } from "@/data/learning-hub";
import { StudentInternshipSection } from "@/components/StudentInternshipSection";

export const dynamic = "force-dynamic";

export default async function StudentPortalPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const db = getDb();
  const enrollments = db
    .prepare(`
      SELECT e.id, e.status, e.progress_pct, e.enrolled_at,
             c.slug, c.title, c.short_code, c.duration, c.category
      FROM enrollments e
      JOIN courses c ON e.course_id = c.id
      WHERE e.student_id = ?
      ORDER BY e.id DESC
    `)
    .all(user.id) as {
    id: number;
    status: string;
    progress_pct: number;
    enrolled_at: string;
    slug: string;
    title: string;
    short_code: string;
    duration: string;
    category: string;
  }[];

  const progressRows = db
    .prepare("SELECT * FROM learning_progress WHERE user_id = ? ORDER BY updated_at DESC")
    .all(user.id) as {
    topic_id: string;
    completed: number;
    bookmarked: number;
    quiz_score: number | null;
    quiz_total: number | null;
  }[];

  const snippets = db
    .prepare("SELECT id, title, language, updated_at FROM saved_snippets WHERE user_id = ? ORDER BY updated_at DESC LIMIT 6")
    .all(user.id) as { id: number; title: string; language: string; updated_at: string }[];

  const certificates = db
    .prepare("SELECT * FROM certificates WHERE student_id = ? ORDER BY id DESC")
    .all(user.id) as {
    id: number;
    certificate_code: string;
    student_name: string;
    course_title: string;
    issue_date: string;
    grade: string;
    status: string;
  }[];

  const completedTopics = progressRows.filter((p) => p.completed === 1);
  const bookmarkedTopics = progressRows.filter((p) => p.bookmarked === 1);
  const lastTopicId = progressRows[0]?.topic_id || HUB_TOPICS[0].id;
  const lastTopic = HUB_TOPICS.find((t) => t.id === lastTopicId) || HUB_TOPICS[0];

  return (
    <div className="bg-[#F7F8FC] min-h-screen py-10">
      <div className="dvi-container space-y-8">
        {/* Welcome Banner */}
        <div className="rounded-2xl bg-[#321078] text-white p-7 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <span className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
              Student Learning Portal
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold">Welcome back, {user.name}</h1>
            <p className="text-sm text-white/80">
              Continue where you left off: <span className="font-semibold text-white">{lastTopic.title}</span>
            </p>
          </div>
          <Link
            href={`/learning-hub?topic=${lastTopic.id}`}
            className="dvi-btn-gold px-5 py-3 text-xs inline-flex items-center gap-2 shrink-0"
          >
            Continue Learning <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="dvi-card p-5">
            <p className="text-xs font-semibold text-[#697386]">Enrolled Courses</p>
            <p className="text-2xl font-extrabold text-[#321078] mt-1">{enrollments.length}</p>
          </div>
          <div className="dvi-card p-5">
            <p className="text-xs font-semibold text-[#697386]">Hub Topics Completed</p>
            <p className="text-2xl font-extrabold text-[#321078] mt-1">
              {completedTopics.length} / {HUB_TOPICS.length}
            </p>
          </div>
          <div className="dvi-card p-5">
            <p className="text-xs font-semibold text-[#697386]">Bookmarked Topics</p>
            <p className="text-2xl font-extrabold text-[#321078] mt-1">{bookmarkedTopics.length}</p>
          </div>
          <div className="dvi-card p-5">
            <p className="text-xs font-semibold text-[#697386]">Certificates Earned</p>
            <p className="text-2xl font-extrabold text-[#D8A52B] mt-1">{certificates.length}</p>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-[#4B16A8]" /> My Enrolled Courses
            </h2>
            <Link href="/courses" className="text-xs font-semibold text-[#4B16A8] hover:underline">
              Browse More Courses
            </Link>
          </div>

          {enrollments.length === 0 ? (
            <div className="dvi-card p-6 text-sm text-[#697386]">
              You have no active course enrollments yet. Visit{" "}
              <Link href="/admission" className="text-[#4B16A8] font-semibold underline">
                Apply for Admission
              </Link>{" "}
              or contact the institute administrator to enroll.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {enrollments.map((en) => (
                <div key={en.id} className="dvi-card p-6 space-y-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[11px] font-bold text-[#4B16A8] uppercase">
                        {en.short_code} • {en.duration}
                      </span>
                      <h3 className="text-lg font-bold text-[#202033]">{en.title}</h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#F7F8FC] border border-[#E8E9F0] text-[#321078] capitalize">
                      {en.status}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-[#697386]">
                      <span>Course Progress</span>
                      <span className="font-bold text-[#321078]">{en.progress_pct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F7F8FC] border border-[#E8E9F0] overflow-hidden">
                      <div
                        className="h-full bg-[#4B16A8] rounded-full"
                        style={{ width: `${en.progress_pct}%` }}
                      />
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Link
                      href={`/courses/${en.slug}`}
                      className="dvi-btn-outline px-4 py-2 text-xs"
                    >
                      Syllabus
                    </Link>
                    <Link
                      href="/learning-hub"
                      className="dvi-btn-primary px-4 py-2 text-xs"
                    >
                      Open Learning Hub
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quiz Scores, Bookmarks & Saved Snippets */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="dvi-card p-6 space-y-4">
            <h3 className="text-base font-bold text-[#202033] flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#D8A52B]" /> Bookmarks &amp; Quiz Scores
            </h3>
            {progressRows.length === 0 ? (
              <p className="text-sm text-[#697386]">
                Complete topics or quizzes in the Learning Hub to see your progress here.
              </p>
            ) : (
              <div className="divide-y divide-[#E8E9F0]">
                {progressRows.map((p) => {
                  const topic = HUB_TOPICS.find((t) => t.id === p.topic_id);
                  if (!topic) return null;
                  return (
                    <div key={p.topic_id} className="py-3 flex items-center justify-between gap-3">
                      <Link
                        href={`/learning-hub?topic=${p.topic_id}`}
                        className="text-sm font-semibold text-[#321078] hover:underline"
                      >
                        {topic.title}
                      </Link>
                      <div className="flex items-center gap-2 text-xs">
                        {p.quiz_score !== null && (
                          <span className="px-2 py-0.5 rounded bg-[#F7F8FC] border border-[#E8E9F0] font-semibold">
                            Quiz: {p.quiz_score}/{p.quiz_total}
                          </span>
                        )}
                        {p.completed === 1 && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="dvi-card p-6 space-y-4">
            <h3 className="text-base font-bold text-[#202033] flex items-center gap-2">
              <Code2 className="w-4 h-4 text-[#4B16A8]" /> Saved Playground Snippets
            </h3>
            {snippets.length === 0 ? (
              <p className="text-sm text-[#697386]">
                Save code from the Learning Hub Coding Playground to access it anytime.
              </p>
            ) : (
              <div className="divide-y divide-[#E8E9F0]">
                {snippets.map((s) => (
                  <div key={s.id} className="py-3 flex items-center justify-between text-sm">
                    <span className="font-medium text-[#202033]">{s.title}</span>
                    <span className="text-xs uppercase font-bold text-[#4B16A8]">{s.language}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Internship Applications & Onboarding */}
        <StudentInternshipSection />

        {/* Certificates */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#202033] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#D8A52B]" /> My Certificates
          </h2>
          {certificates.length === 0 ? (
            <div className="dvi-card p-6 text-sm text-[#697386]">
              Your verified completion certificates will appear here once issued by the institute.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {certificates.map((cert) => (
                <div
                  key={cert.id}
                  className="bg-white rounded-2xl border-2 border-[#321078]/20 p-6 space-y-4 shadow-sm"
                >
                  <div className="flex items-center justify-between border-b border-[#E8E9F0] pb-4">
                    <img
                      src="/images/brand/dvi-logo-full.jpeg"
                      alt="Dev Aashi Institute"
                      className="h-12 w-auto object-contain"
                    />
                    <img
                      src="/images/brand/dvi-emblem.png"
                      alt="DVi Seal"
                      className="h-11 w-11 object-contain"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#D8A52B]">
                      Certificate of Completion
                    </p>
                    <p className="text-xl font-extrabold text-[#321078]">{cert.student_name}</p>
                    <p className="text-sm text-[#697386]">
                      Has successfully completed <strong className="text-[#202033]">{cert.course_title}</strong> with Grade{" "}
                      <strong className="text-[#202033]">{cert.grade}</strong>.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E8E9F0] flex items-center justify-between text-xs text-[#697386]">
                    <span>ID: <strong className="text-[#321078]">{cert.certificate_code}</strong></span>
                    <span>Issued: {cert.issue_date}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
