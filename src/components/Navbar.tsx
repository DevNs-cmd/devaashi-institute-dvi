"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Menu, X, UserCheck, LogOut, ArrowRight, BookOpen, Code2 } from "lucide-react";

interface NavUser {
  id: number;
  name: string;
  email: string;
  role: "admin" | "instructor" | "student" | "partner_rep";
}

interface SearchItem {
  title: string;
  subtitle: string;
  href: string;
  kind: "Course" | "Learning Hub";
}

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Courses", href: "/courses" },
  { label: "Learning Hub", href: "/learning-hub" },
  { label: "Partnership", href: "/partnership" },
  { label: "Internships", href: "/internships" },
  { label: "Campus", href: "/campus" },
  { label: "Contact", href: "/contact" },
];

export function Navbar({ initialUser }: { initialUser: NavUser | null }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [searchItems, setSearchItems] = useState<SearchItem[]>([]);
  const [user, setUser] = useState<NavUser | null>(initialUser);

  useEffect(() => {
    setUser(initialUser);
  }, [initialUser]);

  useEffect(() => {
    if (!searchOpen || searchItems.length > 0) return;
    fetch("/api/courses")
      .then((r) => r.json())
      .then((data) => {
        const courseResults: SearchItem[] = (data.courses || []).map(
          (c: { title: string; duration: string; category: string; slug: string }) => ({
            title: c.title,
            subtitle: `${c.category} • ${c.duration}`,
            href: `/courses/${c.slug}`,
            kind: "Course",
          })
        );
        const hubShortcuts: SearchItem[] = [
          { title: "HTML5 Document Structure", subtitle: "Web Development • Learning Hub", href: "/learning-hub?topic=html-basics", kind: "Learning Hub" },
          { title: "CSS Grid & Responsive Design", subtitle: "Web Development • Learning Hub", href: "/learning-hub?topic=css-grid-rwd", kind: "Learning Hub" },
          { title: "JavaScript DOM & Forms", subtitle: "Web Development • Learning Hub", href: "/learning-hub?topic=js-dom-events", kind: "Learning Hub" },
          { title: "Python Variables & Loops", subtitle: "Programming • Learning Hub", href: "/learning-hub?topic=python-basics", kind: "Learning Hub" },
          { title: "SQL Tables & Joins", subtitle: "Database • Learning Hub", href: "/learning-hub?topic=sql-queries-joins", kind: "Learning Hub" },
          { title: "Tally Prime Vouchers & GST", subtitle: "Accounting • Learning Hub", href: "/learning-hub?topic=accounting-tally-gst", kind: "Learning Hub" },
        ];
        setSearchItems([...courseResults, ...hubShortcuts]);
      })
      .catch(() => {});
  }, [searchOpen, searchItems.length]);

  const filtered = query.trim()
    ? searchItems.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : searchItems.slice(0, 6);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setUser(null);
    router.push("/");
    router.refresh();
  }

  const portalHref =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "instructor"
      ? "/instructor"
      : user?.role === "partner_rep"
      ? "/admin/internships"
      : "/portal";

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-[#E8E9F0] bg-white/95 backdrop-blur-md">
        <div className="dvi-container flex h-[74px] items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src="/images/brand/dvi-logo-mark.jpeg"
              alt="Dev Aashi Institute Logo"
              className="h-10 w-auto object-contain rounded-md"
            />
            <div className="flex flex-col leading-tight">
              <span className="font-bold text-[15px] tracking-tight text-[#321078] group-hover:text-[#4B16A8] transition-colors">
                DEVAASHI INSTITUTE
              </span>
              <span className="text-[10px] font-semibold tracking-[0.16em] text-[#D8A52B]">
                LEARN. INNOVATE. LEAD.
              </span>
            </div>
          </Link>

          {/* Middle: Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/" ? pathname === "/" : pathname?.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-[14px] font-medium transition-colors ${
                    active
                      ? "text-[#4B16A8] bg-[#F7F8FC] font-semibold"
                      : "text-[#202033] hover:text-[#4B16A8] hover:bg-[#F7F8FC]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Actions */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search courses and learning hub"
              className="p-2.5 rounded-lg border border-[#E8E9F0] text-[#697386] hover:text-[#321078] hover:border-[#4B16A8] transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Login / Sign-in temporarily commented out
            {user ? (
              <div className="flex items-center gap-2">
                <Link
                  href={portalHref}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#E8E9F0] bg-[#F7F8FC] text-[13px] font-semibold text-[#321078] hover:border-[#4B16A8]"
                >
                  <UserCheck className="w-4 h-4 text-[#4B16A8]" />
                  <span>{user.role === "admin" ? "Admin" : user.role === "instructor" ? "Instructor" : "My Portal"}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Sign out"
                  className="p-2 rounded-lg border border-[#E8E9F0] text-[#697386] hover:text-red-600"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <Link
                href="/login"
                className="dvi-btn-outline px-4 py-2 text-[13px] inline-flex items-center"
              >
                Student Login
              </Link>
            )}
            */}

            <Link
              href="/admission"
              className="dvi-btn-primary px-4 py-2 text-[13px] inline-flex items-center gap-1.5"
            >
              Apply for Admission
            </Link>
          </div>

          {/* Mobile Buttons */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              className="p-2 rounded-lg border border-[#E8E9F0] text-[#202033]"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg border border-[#E8E9F0] text-[#202033]"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-[#E8E9F0] bg-white px-5 py-4 space-y-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-[15px] font-medium text-[#202033] hover:bg-[#F7F8FC] hover:text-[#4B16A8]"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-3 border-t border-[#E8E9F0] flex flex-col gap-2">
              {/* Login / Sign-in temporarily commented out
              {user ? (
                <>
                  <Link
                    href={portalHref}
                    onClick={() => setMobileOpen(false)}
                    className="dvi-btn-outline px-4 py-2.5 text-center text-[14px]"
                  >
                    Open {user.role === "admin" ? "Admin Dashboard" : user.role === "instructor" ? "Instructor Dashboard" : "Student Portal"}
                  </Link>
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="px-4 py-2 text-sm text-red-600 font-medium"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="dvi-btn-outline px-4 py-2.5 text-center text-[14px]"
                >
                  Student Login
                </Link>
              )}
              */}
              <Link
                href="/admission"
                onClick={() => setMobileOpen(false)}
                className="dvi-btn-primary px-4 py-2.5 text-center text-[14px]"
              >
                Apply for Admission
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Search Modal */}
      {searchOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#202033]/40 backdrop-blur-xs flex items-start justify-center pt-20 px-4"
          onClick={() => setSearchOpen(false)}
        >
          <div
            className="w-full max-w-xl bg-white rounded-2xl border border-[#E8E9F0] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E8E9F0]">
              <Search className="w-5 h-5 text-[#4B16A8]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses (Python, Tally, DCA, Data Analytics) or Learning Hub..."
                className="w-full text-[15px] text-[#202033] placeholder-[#697386] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 text-[#697386] hover:text-[#202033]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-80 overflow-y-auto divide-y divide-[#E8E9F0]">
              {filtered.length === 0 ? (
                <div className="p-6 text-center text-sm text-[#697386]">
                  No matching courses or topics found.
                </div>
              ) : (
                filtered.map((item) => (
                  <Link
                    key={item.href + item.title}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="flex items-center justify-between px-4 py-3 hover:bg-[#F7F8FC] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-[#F7F8FC] border border-[#E8E9F0] flex items-center justify-center text-[#4B16A8]">
                        {item.kind === "Course" ? <BookOpen className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#202033]">{item.title}</p>
                        <p className="text-xs text-[#697386]">{item.subtitle}</p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#697386]" />
                  </Link>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
