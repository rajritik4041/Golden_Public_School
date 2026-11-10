import { Metadata } from "next";
import Link from "next/link";
import {
  FileText,
  PhoneCall,
  ClipboardCheck,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Info,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Admission Procedure & Steps | Golden Future Public School",
  description:
    "Follow the clear 5-step admission procedure for enrolling your child at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function AdmissionProcedurePage() {
  const steps = [
    {
      num: "01",
      title: "Submit an Online Enquiry",
      desc: "Fill out the simple online admission enquiry form on this website or call the school office to register your initial interest for the 2026-2027 academic session.",
      highlight: "Online / Phone",
    },
    {
      num: "02",
      title: "School Contact & Interaction",
      desc: "Our admission counselor will reach out to schedule a convenient campus visit. You and your child will have an opportunity to meet the teachers and tour the school grounds.",
      highlight: "Campus Visit",
    },
    {
      num: "03",
      title: "Obtain Official Application Form",
      desc: "Collect the official school admission application kit from the administrative office during regular working hours (8:00 AM – 2:30 PM).",
      highlight: "Office Desk",
    },
    {
      num: "04",
      title: "Submit Required Documents",
      desc: "Complete the form and attach copies of birth certificate, previous school transfer certificate (for Class 2+), passport-size photographs, and student/parent Aadhaar cards.",
      highlight: "Verification",
    },
    {
      num: "05",
      title: "Admission Confirmation & Enrollment",
      desc: "Following review of paperwork and seat availability, the admission is confirmed upon completion of registration formalities, fee payment, and issuance of student ID/roll number.",
      highlight: "Welcome to School",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "Admissions", href: "/admissions" },
          { label: "Admission Procedure" },
        ]}
        title="Admission Procedure (Step-by-Step)"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Application Guide"
            title="5-Step Admission Procedure"
            subtitle="A clear, organized roadmap designed to help parents smoothly register their children for the 2026–2027 academic term."
          />

          {/* Workflow Steps Vertical Timeline */}
          <div className="max-w-4xl mx-auto space-y-6">
            {steps.map((st, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row items-start sm:items-center gap-6 relative"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#142D52] text-[#F2B544] flex items-center justify-center font-extrabold text-2xl shrink-0 shadow-md">
                  {st.num}
                </div>

                <div className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#16866B] bg-[#16866B]/10 px-2.5 py-0.5 rounded-full">
                      {st.highlight}
                    </span>
                    <h3 className="text-lg font-bold text-[#142D52]">
                      {st.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#202B3C]/80 leading-relaxed">
                    {st.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Important Procedural Notice */}
          <div className="max-w-4xl mx-auto p-6 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold text-amber-950">Administrative Note</p>
              <p className="text-xs mt-1 leading-relaxed text-amber-900/90">
                These procedural steps outline the standard website enrollment workflow. Final admission
                confirmation is subject to classroom capacity and documentary verification by the school
                administrative office under the leadership of the school head.
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="text-center pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/admissions"
              className="px-6 py-3 rounded-xl font-bold text-[#142D52] bg-[#F2B544] hover:bg-[#d49826] transition-all text-xs sm:text-sm shadow-md"
            >
              Submit Admission Enquiry Online
            </Link>
            <Link
              href="/admissions/eligibility"
              className="px-6 py-3 rounded-xl font-bold text-[#142D52] bg-white border border-slate-200 hover:border-[#142D52] transition-all text-xs sm:text-sm"
            >
              View Document Checklist
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

