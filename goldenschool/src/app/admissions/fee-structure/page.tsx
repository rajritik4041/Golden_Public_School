import { Metadata } from "next";
import Link from "next/link";
import {
  CreditCard,
  Download,
  AlertCircle,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  Building,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Fee Structure & Payment Policy | Golden Future Public School",
  description:
    "Transparent fee guidelines, installment schedules, and official fee document for Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function FeeStructurePage() {
  const feeTiers = [
    {
      category: "Pre-Primary Wing (Nursery / KG)",
      admissionFee: "Nominal (One-Time at Admission)",
      tuitionCycle: "Quarterly Installments",
      includes: "Classroom instruction, activity materials & daycare supervision",
    },
    {
      category: "Primary Education (Classes 1 to 5)",
      admissionFee: "Nominal (One-Time at Admission)",
      tuitionCycle: "Quarterly Installments",
      includes: "Core academics, computer lab, sports training & terminal tests",
    },
    {
      category: "Upper Primary Education (Classes 6 to 8)",
      admissionFee: "Nominal (One-Time at Admission)",
      tuitionCycle: "Quarterly Installments",
      includes: "Science practical kits, computer literacy, library access & sports",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "Admissions", href: "/admissions" },
          { label: "Fee Structure" },
        ]}
        title="Fee Structure & Guidelines (2026–2027)"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Financial Clarity"
            title="Transparent Fee Structure & Policy"
            subtitle="Committed to providing high-quality, values-based schooling at reasonable, affordable institutional rates for the local community."
          />

          {/* Institutional Fee Policy Banner */}
          <div className="bg-[#142D52] rounded-3xl p-8 sm:p-10 text-white relative overflow-hidden">
            <div className="relative z-10 max-w-3xl space-y-4">
              <span className="text-xs font-bold text-[#F2B544] uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/15">
                Official Fee Guidelines
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Affordable, Inclusive & Transparent
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Golden Future Public School strives to keep quality English medium education within reach of every
                family in Madhupur and Sonbhadra. In strict adherence to state educational regulations, official fee
                circulars are updated annually by the school management and displayed on the school notice board.
              </p>
              <div className="pt-2">
                <a
                  href="#fee-details"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-xs bg-[#F2B544] text-[#142D52] hover:bg-[#d49826] transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Official Fee Circular (PDF)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Class-wise Fee Table */}
          <div id="fee-details" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-6">
            <h3 className="text-xl font-bold text-[#142D52] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#16866B]" />
              Fee Structure Overview by Academic Section
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200 text-[#142D52]">
                    <th className="py-3 px-4 font-bold">Academic Stage</th>
                    <th className="py-3 px-4 font-bold">Admission & Reg. Fee</th>
                    <th className="py-3 px-4 font-bold">Tuition Fee Schedule</th>
                    <th className="py-3 px-4 font-bold">Key Inclusions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {feeTiers.map((tier, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                      <td className="py-4 px-4 font-bold text-[#142D52]">{tier.category}</td>
                      <td className="py-4 px-4 text-[#202B3C]">{tier.admissionFee}</td>
                      <td className="py-4 px-4 text-[#16866B] font-semibold">{tier.tuitionCycle}</td>
                      <td className="py-4 px-4 text-slate-500 text-xs">{tier.includes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 text-xs text-slate-600 space-y-1">
              <p className="font-semibold text-[#142D52]">Fee Transparency Note:</p>
              <p>
                Exact class-wise tuition figures, bus transport tariffs, and uniform guidelines are furnished
                in the official printed prospectus slip at the school office. No hidden charges or unauthorized
                donations are ever solicited.
              </p>
            </div>
          </div>

          {/* Payment Terms & Instructions */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
              <h4 className="text-base font-bold text-[#142D52] flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-[#F2B544]" />
                Accepted Payment Methods
              </h4>
              <ul className="space-y-2 text-xs sm:text-sm text-[#202B3C]/80">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16866B] shrink-0" />
                  <span>Cash deposit at the school administrative accounts desk</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16866B] shrink-0" />
                  <span>UPI / QR code payment at the school office</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#16866B] shrink-0" />
                  <span>Bank demand draft or direct NEFT / IMPS transfer</span>
                </li>
              </ul>
            </div>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
              <h4 className="text-base font-bold text-[#142D52] flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#16866B]" />
                Installment Deadlines
              </h4>
              <p className="text-xs text-[#202B3C]/80 leading-relaxed">
                Fees can be deposited quarterly or on a monthly basis according to parental convenience.
                Official printed fee receipts are issued immediately upon every transaction.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="text-xs font-bold text-[#142D52] hover:underline"
                >
                  Contact School Accounts Office for Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

