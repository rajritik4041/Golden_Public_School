import { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Privacy Policy | Golden Future Public School, Madhupur",
  description: "Privacy policy regarding student records and website admission enquiries at Golden Future Public School.",
};

export default function PrivacyPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Privacy Policy" }]}
        title="Privacy Policy & Student Data Protection"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-sm space-y-6 text-xs sm:text-sm text-[#202B3C]/85 leading-relaxed">
          <div className="border-b border-slate-100 pb-4">
            <h1 className="text-2xl font-bold text-[#142D52]">
              Privacy & Data Protection Policy
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Effective Date: Academic Year 2026–2027 • Golden Future Public School, Madhupur
            </p>
          </div>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">1. Introduction & Scope</h2>
            <p>
              Golden Future Public School (&quot;the School&quot;, &quot;we&quot;, &quot;our&quot;) is committed to respecting and
              protecting the personal privacy of all students, parents, guardians, and visitors who interact with our
              official website and digital administrative channels.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">2. Collection of Admission Enquiries</h2>
            <p>
              When prospective parents submit an online admission enquiry or contact request, we collect pertinent details
              including parent name, student name, grade/class seeking admission, telephone number, and optional email.
              This information is used strictly for evaluating admission requests, providing application guidance, and
              answering institutional queries.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">3. Confidentiality of Personal Information</h2>
            <p>
              We adhere strictly to educational confidentiality ethics. We never sell, lease, disclose, or publicly
              display student or parent details submitted through our forms. All admissions data is stored securely and
              accessible only by authorized administrative personnel.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">4. Student Photographs & Media Consent</h2>
            <p>
              Photographs and video clips displayed in the school gallery and event coverage are published solely to celebrate
              academic, cultural, and sports achievements. Parents wishing to withhold media consent for their ward may notify
              the school administrative office in writing.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-bold text-[#142D52]">5. Contact Regarding Privacy</h2>
            <p>
              For questions regarding our privacy practices, please contact the School Head at the administrative desk:
              Madhupur, Bat Bantara, Robertsganj, Sonbhadra, UP – 231216.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}

