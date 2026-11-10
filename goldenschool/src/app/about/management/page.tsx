import { Metadata } from "next";
import { ShieldCheck, Award, Users, BookOpen, CheckCircle, HeartHandshake } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "School Management & Governance | Golden Future Public School",
  description:
    "Meet the school leadership, administrative committee, and management board of Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function ManagementPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "About Us", href: "/about" },
          { label: "Management & Governance" },
        ]}
        title="Chairman & School Leadership"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Institutional Governance"
            title="School Leadership & Administration"
            subtitle="Dedicated leadership guiding Golden Future Public School with transparency, vision, and deep community accountability."
          />

          {/* Profile Card: School Head & Management */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-4 text-center">
                <div className="relative inline-block">
                  <div className="w-48 h-48 sm:w-56 sm:h-56 rounded-2xl overflow-hidden shadow-xl border-4 border-[#142D52] mx-auto">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"
                      alt="Rajdev Maurya - School Head"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#F2B544] text-[#142D52] text-xs font-black uppercase px-3 py-1 rounded-full shadow border border-[#142D52]">
                    School Head
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-xl font-bold text-[#142D52]">
                    {SCHOOL_INFO.leadership.headName}
                  </h3>
                  <p className="text-xs text-[#16866B] font-semibold">
                    {SCHOOL_INFO.leadership.headTitle}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Listed in Official Educational Records
                  </p>
                </div>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold text-[#142D52] uppercase tracking-wider bg-[#142D52]/10 px-3 py-1 rounded-full">
                  Administrative Perspective
                </span>
                <h3 className="text-2xl font-bold text-[#142D52]">
                  Leading with Vision, Compassion, and Integrity
                </h3>

                <p className="text-sm text-[#202B3C]/80 leading-relaxed">
                  Under the stewardship of our leadership team, Golden Future Public School has stood as a beacon
                  of foundational education in Madhupur since 2015. Our administration ensures that every child receives
                  individualized attention, that teachers have modern instructional resources, and that parents remain
                  closely involved in their ward&apos;s academic journey.
                </p>

                <p className="text-sm text-[#202B3C]/80 leading-relaxed">
                  We believe that strong institutions are built on clear ethics, regular academic audits, and responsive
                  communication with families. The management remains actively invested in upgrading facilities,
                  enhancing teacher capacity, and maintaining an affordable, inclusive fee structure.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3 text-xs sm:text-sm">
                  {[
                    "Daily administrative supervision and student welfare",
                    "Transparent academic calendar and timely circulars",
                    "Continuous teacher training and classroom observations",
                    "Open-door policy for parent suggestions and feedback",
                  ].map((pt, i) => (
                    <div key={i} className="flex items-center gap-2 font-medium text-[#142D52]">
                      <CheckCircle className="w-4 h-4 text-[#16866B] shrink-0" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Governance Principles */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <ShieldCheck className="w-8 h-8 text-[#142D52] mb-3" />
              <h4 className="text-base font-bold text-[#142D52] mb-1.5">
                Ethical Governance
              </h4>
              <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                Operating strictly within state educational guidelines, preserving truthfulness in academic records,
                and safeguarding student well-being at every step.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <HeartHandshake className="w-8 h-8 text-[#F2B544] mb-3" />
              <h4 className="text-base font-bold text-[#142D52] mb-1.5">
                Community Partnership
              </h4>
              <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                Partnering closely with local families in Sonbhadra to understand community needs and provide
                relevant, future-ready education.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
              <Award className="w-8 h-8 text-[#16866B] mb-3" />
              <h4 className="text-base font-bold text-[#142D52] mb-1.5">
                Continuous Improvement
              </h4>
              <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                Regularly reviewing learning outcomes, upgrading classroom tools, and conducting faculty workshops
                to keep pace with evolving educational best practices.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

