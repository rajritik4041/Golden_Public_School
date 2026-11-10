import { Metadata } from "next";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  Send,
  HelpCircle,
  Building,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import EnquiryForm from "@/components/EnquiryForm";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Contact Us & Campus Directions | Golden Future Public School, Madhupur",
  description:
    "Contact Golden Future Public School in Madhupur, Bat Bantara, Robertsganj, Sonbhadra, UP. Office hours, location, and online contact form.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Contact Us" }]}
        title="Contact Us & Campus Location"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Get in Touch"
            title="We Are Here to Guide & Welcome You"
            subtitle="Whether you have questions regarding admissions, academic curriculum, or wish to schedule a campus visit, our administration is ready to assist."
          />

          {/* Contact Details & Enquiry Form Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Campus Info & Visiting Hours */}
            <div className="lg:col-span-6 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
                <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                  Official Communication
                </span>
                <h3 className="text-2xl font-bold text-[#142D52]">
                  School Administrative Office
                </h3>

                <div className="space-y-4 text-xs sm:text-sm text-[#202B3C]/85">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#142D52]/10 text-[#142D52] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#142D52]">Campus Postal Address</h4>
                      <p className="text-slate-600 leading-relaxed mt-0.5">
                        Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh – 231216
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#16866B]/10 text-[#16866B] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#142D52]">Office & Visiting Timings</h4>
                      <p className="text-slate-600 leading-relaxed mt-0.5">
                        Monday to Saturday: 8:00 AM – 2:30 PM
                      </p>
                      <p className="text-[11px] text-[#16866B] font-semibold mt-0.5">
                        Parent Visits & Admission Enquiries: 10:00 AM – 1:00 PM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#F2B544]/20 text-[#d49826] flex items-center justify-center shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#142D52]">Telephone Enquiries</h4>
                      <p className="text-slate-600 leading-relaxed mt-0.5">
                        +91 94158 XXXXX / School Reception Desk
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#142D52]/10 text-[#142D52] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-[#142D52]">Official Email Communication</h4>
                      <p className="text-slate-600 leading-relaxed mt-0.5">
                        contact@goldenfuturemadhupur.edu.in
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-xs text-slate-500 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#16866B] shrink-0" />
                  <span>UDISE: 09700319516 • Recognized Co-ed English Medium</span>
                </div>
              </div>

              {/* Campus Location Map View */}
              <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
                <h4 className="font-bold text-[#142D52] text-sm flex items-center gap-2">
                  <Building className="w-4 h-4 text-[#F2B544]" />
                  Locate Our Campus in Madhupur, Sonbhadra
                </h4>
                <div className="w-full h-64 rounded-2xl overflow-hidden relative bg-slate-100 border border-slate-200">
                  <iframe
                    title="Golden Future Public School Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115858.07005886915!2d83.0031908865715!3d24.686523177695304!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x398e4f16429ea377%3A0x6b63f8d38a0f025e!2sRobertsganj%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
                <p className="text-[11px] text-slate-500">
                  Located along accessible rural-urban roads in Madhupur, Bat Bantara, easily reachable from Robertsganj.
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Contact / Enquiry Form */}
            <div className="lg:col-span-6">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

