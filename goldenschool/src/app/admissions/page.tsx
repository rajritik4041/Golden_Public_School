import { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  Calendar,
  CheckCircle,
  HelpCircle,
  Phone,
  Mail,
  MapPin,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import EnquiryForm from "@/components/EnquiryForm";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Admissions 2026-2027 | Golden Future Public School, Madhupur",
  description:
    "Admissions open for academic session 2026-2027. Review admission guidelines, eligibility, required documents, and submit an online enquiry.",
};

export default function AdmissionsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Admissions", href: "/admissions" }, { label: "Overview" }]}
        title="Admissions Open • Academic Session 2026–2027"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Join Our Family"
            title="Start Your Child's Journey at Golden Future"
            subtitle="Admissions are currently underway for Classes 1 to 8. We welcome parents to learn about our values-based, student-focused academic environment."
          />

          {/* Dual Column: Guidelines & Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Guidelines & Quick Steps */}
            <div className="lg:col-span-7 space-y-8">
              <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-6">
                <span className="text-xs font-bold text-[#142D52] uppercase tracking-wider bg-[#142D52]/10 px-3 py-1 rounded-full">
                  Admission Policy
                </span>
                <h3 className="text-2xl font-bold text-[#142D52]">
                  A Welcoming, Fair & Transparent Process
                </h3>

                <p className="text-sm text-[#202B3C]/80 leading-relaxed">
                  Golden Future Public School admits students on a non-discriminatory basis, welcoming children
                  of all backgrounds and communities. We evaluate prospective students through a friendly,
                  informal interaction designed to understand their current learning level rather than create pressure.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <Link
                    href="/admissions/procedure"
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#142D52] transition-colors group block"
                  >
                    <div className="text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] flex items-center justify-between mb-1">
                      <span>Admission Procedure</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] text-slate-500">Step-by-step 5 stage application flow</p>
                  </Link>

                  <Link
                    href="/admissions/eligibility"
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#142D52] transition-colors group block"
                  >
                    <div className="text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] flex items-center justify-between mb-1">
                      <span>Eligibility & Documents</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] text-slate-500">Age requirements & paperwork checklist</p>
                  </Link>

                  <Link
                    href="/admissions/fee-structure"
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#142D52] transition-colors group block"
                  >
                    <div className="text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] flex items-center justify-between mb-1">
                      <span>Fee Structure Details</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] text-slate-500">Transparent payment schedule & policy</p>
                  </Link>

                  <Link
                    href="/contact"
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 hover:border-[#142D52] transition-colors group block"
                  >
                    <div className="text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] flex items-center justify-between mb-1">
                      <span>Campus Visit & Desk</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <p className="text-[11px] text-slate-500">Office timings & location map</p>
                  </Link>
                </div>
              </div>

              {/* Admission Office Information Card */}
              <div className="bg-[#142D52] text-white rounded-3xl p-8 space-y-4">
                <h4 className="text-lg font-bold text-[#F2B544] flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" />
                  School Admission Helpdesk
                </h4>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Parents wishing to submit hard-copy admission forms or tour the classrooms are invited
                  to visit the school administrative office during designated visiting hours:
                </p>
                <div className="space-y-2 text-xs text-slate-200 pt-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#F2B544]" />
                    <span>Office Hours: Monday – Saturday (8:00 AM – 2:30 PM)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#F2B544]" />
                    <span>Madhupur, Bat Bantara, Robertsganj, Sonbhadra – 231216</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Online Enquiry Form */}
            <div className="lg:col-span-5">
              <EnquiryForm />
            </div>
          </div>

          {/* Frequently Asked Questions */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#142D52] flex items-center gap-2">
              <HelpCircle className="w-6 h-6 text-[#F2B544]" />
              Admission Frequently Asked Questions
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
              <div className="space-y-1.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#142D52]">Which classes are currently open for admission?</h4>
                <p className="text-slate-600 leading-relaxed">
                  Admissions are open for Classes 1 to 8 for the upcoming 2026–2027 academic session,
                  subject to classroom seat availability.
                </p>
              </div>

              <div className="space-y-1.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#142D52]">What documents are required at the time of admission?</h4>
                <p className="text-slate-600 leading-relaxed">
                  Birth Certificate, student Aadhaar copy, 4 passport photos, parent Aadhaar copy, and
                  Transfer Certificate (TC) from the previous school for Class 2 onwards.
                </p>
              </div>

              <div className="space-y-1.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#142D52]">Is transport facility available for students?</h4>
                <p className="text-slate-600 leading-relaxed">
                  Yes, local van/bus transportation routes connect Madhupur, Bat Bantara, and adjoining
                  villages across Robertsganj. Please verify routes at the admission desk.
                </p>
              </div>

              <div className="space-y-1.5 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                <h4 className="font-bold text-[#142D52]">What is the medium of instruction?</h4>
                <p className="text-slate-600 leading-relaxed">
                  English medium instruction is followed, with balanced bilingual support in Hindi to ensure
                  every child understands core concepts thoroughly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

