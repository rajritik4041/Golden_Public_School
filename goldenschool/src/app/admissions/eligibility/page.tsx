import { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileCheck, ShieldCheck, AlertCircle, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Eligibility & Required Documents | Golden Future Public School",
  description:
    "Review age criteria and document checklist for admission into Classes 1 to 8 at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function EligibilityPage() {
  const ageCriteria = [
    { grade: "Pre-Primary / Nursery", age: "3 to 4 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 1", age: "5 to 6 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 2", age: "6 to 7 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 3", age: "7 to 8 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 4", age: "8 to 9 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 5", age: "9 to 10 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 6", age: "10 to 11 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 7", age: "11 to 12 Years", cutoff: "As on 31st March 2026" },
    { grade: "Class 8", age: "12 to 13 Years", cutoff: "As on 31st March 2026" },
  ];

  const requiredDocuments = [
    {
      title: "Date of Birth Certificate",
      desc: "Original municipal or panchayat birth certificate for verification, along with one self-attested photocopy.",
      mandatory: true,
    },
    {
      title: "Transfer Certificate (TC)",
      desc: "Original TC countersigned by the competent educational authority (required for students joining Class 2 onwards).",
      mandatory: true,
    },
    {
      title: "Previous Class Report Card",
      desc: "Photocopy of previous class progress report or marksheet demonstrating academic continuity.",
      mandatory: true,
    },
    {
      title: "Student Passport-Size Photographs",
      desc: "4 recent color passport-size photographs of the student in formal attire with plain white/light background.",
      mandatory: true,
    },
    {
      title: "Aadhaar Card Copies",
      desc: "Photocopies of student Aadhaar card and parent / guardian Aadhaar card for identification and administrative records.",
      mandatory: true,
    },
    {
      title: "Address & Caste Certificate (If Applicable)",
      desc: "Valid residential proof (Ration card / Electricity bill) and caste/category certificate if applying under specific government provisions.",
      mandatory: false,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "Admissions", href: "/admissions" },
          { label: "Eligibility & Documents" },
        ]}
        title="Admission Eligibility Criteria & Documents"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Requirements"
            title="Eligibility Criteria & Documentation Checklist"
            subtitle="Please review the prescribed age brackets and paperwork required at the time of admission confirmation."
          />

          {/* Age Criteria Table */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold text-[#142D52] mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#16866B]" />
              Recommended Age Guidelines (Academic Session 2026–2027)
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[#142D52]">
                    <th className="py-3 px-4 font-bold">Class / Grade</th>
                    <th className="py-3 px-4 font-bold">Recommended Age Bracket</th>
                    <th className="py-3 px-4 font-bold">Cut-off Benchmark</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {ageCriteria.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-3 px-4 font-semibold text-[#142D52]">{row.grade}</td>
                      <td className="py-3 px-4 text-[#202B3C] font-medium">{row.age}</td>
                      <td className="py-3 px-4 text-slate-500">{row.cutoff}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Documents Checklist Grid */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#142D52] flex items-center gap-2">
              <FileCheck className="w-6 h-6 text-[#F2B544]" />
              Required Document Checklist
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {requiredDocuments.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#142D52]/10 text-[#142D52] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-[#16866B]" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="text-base font-bold text-[#142D52]">{doc.title}</h4>
                      {doc.mandatory ? (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-red-600 bg-red-50 px-2 py-0.5 rounded">
                          Mandatory
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                          Optional
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#202B3C]/75 leading-relaxed">{doc.desc}</p>
                  </div>
                </div>
              ))}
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
              href="/admissions/procedure"
              className="px-6 py-3 rounded-xl font-bold text-[#142D52] bg-white border border-slate-200 hover:border-[#142D52] transition-all text-xs sm:text-sm"
            >
              View 5-Step Admission Procedure
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

