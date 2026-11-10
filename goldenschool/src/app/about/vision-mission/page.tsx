import { Metadata } from "next";
import { Eye, Target, Compass, Heart, Award, Shield, Users, Sparkles, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Vision & Mission | Golden Future Public School, Madhupur",
  description:
    "Explore the vision, mission, core values, and educational goals of Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function VisionMissionPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "About Us", href: "/about" },
          { label: "Vision & Mission" },
        ]}
        title="Vision, Mission & Core Values"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Top Intro */}
          <SectionHeader
            badge="Guiding Principles"
            title="The Compass of Our Institution"
            subtitle="Our vision and mission chart the course for every academic program, teacher interaction, and student endeavor."
          />

          {/* Section 1: Vision & Mission Dual Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {/* Our Vision Card */}
            <div className="rounded-3xl p-8 sm:p-10 bg-white border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#F2B544]/10 rounded-bl-full pointer-events-none" />
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#142D52] text-[#F2B544] flex items-center justify-center mb-6 shadow-md">
                  <Eye className="w-7 h-7" />
                </div>

                <span className="text-xs font-bold text-[#F2B544] uppercase tracking-wider bg-[#142D52] px-3 py-1 rounded-full">
                  Our Long-Term Aspiration
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142D52] mt-3 mb-4">
                  Our Vision
                </h2>

                <p className="text-sm sm:text-base text-[#202B3C]/80 leading-relaxed">
                  To be an exemplary center of primary and upper primary education in Sonbhadra,
                  recognized for inspiring academic excellence, nurturing compassionate leaders,
                  and bridging educational divides by cultivating curious minds who contribute
                  constructively to their communities, state, and nation.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#142D52]">
                <Sparkles className="w-4 h-4 text-[#F2B544]" />
                <span>Illuminating Every Student&apos;s Unique Potential</span>
              </div>
            </div>

            {/* Our Mission Card */}
            <div className="rounded-3xl p-8 sm:p-10 bg-white border border-slate-100 shadow-sm relative overflow-hidden flex flex-col justify-between group hover:shadow-xl transition-all">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#16866B]/10 rounded-bl-full pointer-events-none" />
              <div>
                <div className="w-14 h-14 rounded-2xl bg-[#16866B] text-white flex items-center justify-center mb-6 shadow-md">
                  <Target className="w-7 h-7" />
                </div>

                <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                  Our Daily Commitment
                </span>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142D52] mt-3 mb-4">
                  Our Mission
                </h2>

                <p className="text-sm sm:text-base text-[#202B3C]/80 leading-relaxed">
                  To provide a safe, disciplined, and stimulating learning environment where competent
                  teachers employ child-centric pedagogy, impart strong language and mathematical foundations,
                  instill unwavering moral values, and foster sportsmanship and creative expression in every child.
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-slate-100 flex items-center gap-2 text-xs font-semibold text-[#16866B]">
                <CheckCircle2 className="w-4 h-4 text-[#16866B]" />
                <span>Empowering Students with Knowledge and Character</span>
              </div>
            </div>
          </div>

          {/* Section 2: Our Core Values */}
          <div className="bg-[#142D52] rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-center max-w-2xl mx-auto mb-12">
                <span className="text-xs font-bold text-[#F2B544] uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/15">
                  The Pillars of Character
                </span>
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-extrabold mt-3">
                  Our Core Values
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-2">
                  Values that we practice and instill in every student, classroom, and morning assembly.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  {
                    icon: Shield,
                    title: "Integrity & Truthfulness",
                    desc: "Encouraging honesty in thought, word, and deed, fostering moral courage and personal accountability.",
                  },
                  {
                    icon: Compass,
                    title: "Intellectual Curiosity",
                    desc: "Cultivating the desire to explore, question, experiment, and learn joyfully beyond textbooks.",
                  },
                  {
                    icon: Heart,
                    title: "Empathy & Respect",
                    desc: "Teaching mutual respect, kindness towards all beings, humility, and valuing every peer's voice.",
                  },
                  {
                    icon: Award,
                    title: "Pursuit of Excellence",
                    desc: "Inspiring students to dedicate their finest effort in academics, arts, sports, and daily responsibilities.",
                  },
                ].map((val, idx) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={idx}
                      className="p-6 rounded-2xl bg-[#0c1c33]/80 border border-white/10 backdrop-blur-xs flex flex-col justify-between"
                    >
                      <div>
                        <div className="w-12 h-12 rounded-xl bg-[#F2B544]/20 text-[#F2B544] flex items-center justify-center mb-4">
                          <Icon className="w-6 h-6" />
                        </div>
                        <h4 className="text-base font-bold text-white mb-2">
                          {val.title}
                        </h4>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          {val.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Section 3: Educational Goals */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-sm">
            <h3 className="text-xl sm:text-2xl font-bold text-[#142D52] mb-6">
              Our Specific Educational Goals
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-[#202B3C]/80">
              {[
                "Deliver 100% conceptual mastery in foundational reading, writing, and numeracy.",
                "Build bilingual communication confidence in English and Hindi among all students.",
                "Equip students with digital literacy and basic ICT awareness starting in primary classes.",
                "Ensure every child actively participates in sports, morning drills, and physical wellness.",
                "Cultivate awareness of environmental protection, clean habits, and community hygiene.",
                "Maintain close, respectful collaboration with parents through regular academic updates.",
              ].map((goal, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <CheckCircle2 className="w-4 h-4 text-[#16866B] shrink-0 mt-0.5" />
                  <span className="font-medium text-[#142D52]">{goal}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

