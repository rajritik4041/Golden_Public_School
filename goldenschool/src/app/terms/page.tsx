import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Terms & Conditions | Golden Future Public School, Madhupur",
  description: "Terms and conditions of website use for Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function TermsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Terms of Use" }]}
        title="Terms & Conditions of Website Use"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-sm space-y-6 text-xs sm:text-sm text-[#202B3C]/85 leading-relaxed">
          <div className="border-b border-slate-100 pb-4">
            <h1 className="text-2xl font-bold text-[#142D52]">
              Website Terms of Use & Institutional Notices
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Golden Future Public School • UDISE: 09700319516 • Madhupur, Sonbhadra (UP)
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this official institutional website, you acknowledge having read and agreed to
              these Terms and Conditions, which are designed to protect both the visitor and the educational institution.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">2. Content Authenticity & Public Information</h2>
            <p>
              All institutional details, including school registration (UDISE 09700319516), year of establishment (2015),
              academic divisions (Classes 1–8), and leadership records, are derived from verified official public listings.
              Prospective parents are advised that online enquiry submissions do not constitute an automatic grant of
              admission; final admission is subject to official document verification and seat availability.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">3. Intellectual Property</h2>
            <p>
              The design layout, logos, text, and educational resources on this website are the intellectual property of
              Golden Future Public School. Unauthorized reproduction or commercial re-use without explicit written consent
              is strictly prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">4. Jurisdictional Governance</h2>
            <p>
              Any disputes or legal inquiries arising out of website usage or institutional procedures shall be governed
              under the jurisdiction of courts in Sonbhadra district, Uttar Pradesh, India.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

