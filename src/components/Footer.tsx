import Link from "next/link";
import { getInstituteSettings } from "@/lib/settings";
import { getPrimaryPartner } from "@/lib/partnership";
import { Mail, Phone, MapPin, ShieldCheck, ExternalLink } from "lucide-react";

export function Footer() {
  const { contact_info } = getInstituteSettings();
  const partner = getPrimaryPartner();

  return (
    <footer className="border-t border-[#E8E9F0] bg-[#F7F8FC] text-[#202033]">
      {/* Premium Partnership Strip */}
      {partner && (
        <div className="bg-white border-b border-[#E8E9F0]">
          <div className="dvi-container py-8 flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className="flex items-center gap-3.5">
                <img
                  src="/images/brand/dvi-logo-mark.jpeg"
                  alt="Dev Aashi Institute"
                  className="h-9 w-auto object-contain"
                />
                <span className="text-lg font-bold text-[#D8A52B]">×</span>
                <a
                  href={partner.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-white rounded-lg px-2 py-1 border border-[#E8E9F0] hover:border-[#4B16A8] transition-colors"
                >
                  <img
                    src={partner.logo_url}
                    alt={partner.name}
                    className="h-8 w-auto object-contain"
                  />
                </a>
              </div>
              <div className="text-center sm:text-left">
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#321078]">
                  Our Technology &amp; Internship Partner
                </p>
                <p className="text-xs text-[#697386] mt-0.5">
                  Connecting education, technology and professional opportunities.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-[#321078]">
              <Link href="/partnership" className="hover:text-[#4B16A8]">
                About Partnership
              </Link>
              <Link href="/internships" className="hover:text-[#4B16A8]">
                Internship Opportunities
              </Link>
              <a
                href={partner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#4B16A8]"
              >
                Technology Partner <ExternalLink className="w-3 h-3" />
              </a>
              <Link
                href="/internships#apply"
                className="dvi-btn-primary px-4 py-2 text-xs"
              >
                Apply for Internship
              </Link>
            </div>
          </div>
        </div>
      )}

      <div className="dvi-container py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <img
              src="/images/brand/dvi-emblem.png"
              alt="Dev Aashi Institute Emblem"
              className="w-11 h-11 object-contain"
            />
            <div>
              <p className="font-bold text-[#321078] text-base">DEV AASHI INSTITUTE</p>
              <p className="text-[11px] font-semibold tracking-widest text-[#D8A52B]">
                LEARN. INNOVATE. LEAD.
              </p>
            </div>
          </div>
          <p className="text-sm text-[#697386] leading-relaxed">
            Physical computer education and professional IT training institute dedicated to practical, job-oriented digital skills.
          </p>
          <div className="flex items-center gap-2 text-xs text-[#697386]">
            <ShieldCheck className="w-4 h-4 text-[#4B16A8]" />
            <span>Structured Classroom + Digital LMS</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078] mb-4">
            Quick Links
          </h3>
          <ul className="space-y-2.5 text-sm text-[#697386]">
            <li><Link href="/about" className="hover:text-[#4B16A8]">About Us</Link></li>
            <li><Link href="/courses" className="hover:text-[#4B16A8]">All Courses</Link></li>
            <li><Link href="/learning-hub" className="hover:text-[#4B16A8]">Dev Aashi Learning Hub</Link></li>
            <li><Link href="/campus" className="hover:text-[#4B16A8]">Campus & Gallery</Link></li>
            <li><Link href="/placements" className="hover:text-[#4B16A8]">Placements</Link></li>
            <li><Link href="/admission" className="hover:text-[#4B16A8]">Apply for Admission</Link></li>
          </ul>
        </div>

        {/* Portals & Verification */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078] mb-4">
            Portals & Academic
          </h3>
          <ul className="space-y-2.5 text-sm text-[#697386]">
            {/* <li><Link href="/login" className="hover:text-[#4B16A8]">Student Login</Link></li> */}
            <li><Link href="/learning-hub" className="hover:text-[#4B16A8]">Learning Hub</Link></li>
            <li><Link href="/verify-certificate" className="hover:text-[#4B16A8]">Certificate Verification</Link></li>
            <li><Link href="/instructor" className="hover:text-[#4B16A8]">Instructor Dashboard</Link></li>
            <li><Link href="/admin" className="hover:text-[#4B16A8]">Admin Dashboard</Link></li>
            <li><Link href="/privacy" className="hover:text-[#4B16A8]">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-[#4B16A8]">Terms & Conditions</Link></li>
          </ul>
        </div>

        {/* Contact Details (Admin-verified) */}
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#321078] mb-4">
            Contact Institute
          </h3>
          <ul className="space-y-3 text-sm text-[#697386]">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#4B16A8] shrink-0 mt-0.5" />
              <span>{contact_info.address}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#4B16A8] shrink-0" />
              <span>{contact_info.phone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#4B16A8] shrink-0" />
              <span>{contact_info.email}</span>
            </li>
          </ul>
          {!contact_info.verified && (
            <p className="mt-3 text-[11px] text-[#697386] bg-white border border-[#E8E9F0] rounded-lg px-2.5 py-1.5">
              Contact address &amp; phone can be verified by the administrator in the Admin Dashboard.
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-[#E8E9F0] bg-white">
        <div className="dvi-container py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#697386]">
          <p>© {new Date().getFullYear()} Dev Aashi Institute. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-[#4B16A8]">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-[#4B16A8]">Terms &amp; Conditions</Link>
            <Link href="/verify-certificate" className="hover:text-[#4B16A8]">Verify Certificate</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
