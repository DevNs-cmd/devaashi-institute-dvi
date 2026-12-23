import { Mail, MapPin, Phone, Clock } from "lucide-react";
import { getInstituteSettings } from "@/lib/settings";
import { getAllCourses } from "@/lib/courses";
import { EnquiryForm } from "@/components/EnquiryForm";

export const dynamic = "force-dynamic";

export default function ContactPage() {
  const { contact_info } = getInstituteSettings();
  const courses = getAllCourses(false);

  return (
    <div className="bg-white">
      <section className="bg-[#F7F8FC] border-b border-[#E8E9F0] py-14">
        <div className="dvi-container space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-[#D8A52B]">
            Get In Touch
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#202033]">
            Contact Dev Aashi Institute
          </h1>
          <p className="text-[#697386] max-w-2xl">
            Reach out for course counselling, batch timings, syllabus guidance, or admission enquiries.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="dvi-container grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5 space-y-5">
            <div className="dvi-card p-6 space-y-5">
              <h2 className="text-lg font-bold text-[#321078]">Institute Contact Information</h2>
              <div className="space-y-4 text-sm text-[#697386]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#4B16A8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#202033]">Campus Address</p>
                    <p>{contact_info.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#4B16A8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#202033]">Phone</p>
                    <p>{contact_info.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#4B16A8] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#202033]">Email</p>
                    <p>{contact_info.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#D8A52B] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold text-[#202033]">Institute Hours</p>
                    <p>{contact_info.hours}</p>
                  </div>
                </div>
              </div>
              {!contact_info.verified && (
                <p className="text-xs text-[#697386] bg-[#F7F8FC] border border-[#E8E9F0] rounded-lg p-3">
                  Note: Official address and phone number can be verified and updated by the administrator in the Admin Dashboard.
                </p>
              )}
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="dvi-card p-6 sm:p-8">
              <EnquiryForm
                courses={courses.map((c) => ({ slug: c.slug, title: c.title }))}
                type="enquiry"
                title="Send Us a Message"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
