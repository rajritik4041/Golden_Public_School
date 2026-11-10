import { Metadata } from "next";
import Link from "next/link";
import { Award, Trophy, Medal, Star, ShieldCheck, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "School Achievements & Student Recognition | Golden Future Public School",
  description:
    "Celebrating student milestones, academic awards, athletic honors, and inter-school recognition at Golden Future Public School, Madhupur.",
};

export default function AchievementsPage() {
  const milestones = [
    {
      year: "2025–2026",
      title: "Block-Level Science & Craft Exhibition Honors",
      category: "Academic Innovation",
      desc: "Our upper primary students earned special commendation for their sustainable rainwater harvesting working model during the sub-district educational fair.",
      badge: "Science Merit",
    },
    {
      year: "2025",
      title: "Inter-School Athletic & Track Championship",
      category: "Sports Excellence",
      desc: "Students of Golden Future secured podium finishes in 100m sprint, 4x100m relay, and long jump in local Robertsganj school tournaments.",
      badge: "Athletics",
    },
    {
      year: "2024",
      title: "Bilingual Elocution & Hindi Diwas Accolades",
      category: "Literary & Cultural",
      desc: "Recognized for exceptional fluency and patriotic poetry recitations during regional cultural meets.",
      badge: "Literary",
    },
    {
      year: "2023",
      title: "Continuous 100% Elementary Completion",
      category: "Academic Consistency",
      desc: "Achieved consistent pass rates for Class 8 graduating batches, successfully preparing scholars for subsequent secondary schooling.",
      badge: "Academic",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Achievements" }]}
        title="Student Achievements & Institutional Honors"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Milestones"
            title="Honoring Hard Work, Talent & Dedication"
            subtitle="Celebrating the accomplishments of our students and the steady progress of Golden Future Public School since its establishment in 2015."
          />

          {/* Timeline / Milestones Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {milestones.map((m, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold text-[#142D52] bg-[#142D52]/10 px-3 py-1 rounded-full">
                      {m.year}
                    </span>
                    <span className="text-xs font-bold text-[#16866B] bg-[#16866B]/10 px-3 py-1 rounded-full flex items-center gap-1">
                      <Medal className="w-3.5 h-3.5" />
                      {m.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                    {m.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#202B3C]/80 leading-relaxed mb-4">
                    {m.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-[#16866B]" />
                  <span>Verified School Records</span>
                </div>
              </div>
            ))}
          </div>

          {/* Core Values Behind Success */}
          <div className="bg-[#142D52] rounded-3xl p-8 sm:p-12 text-white">
            <h3 className="text-xl sm:text-2xl font-bold text-[#F2B544] mb-4">
              Our Definition of True Achievement
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-3xl mb-8">
              At Golden Future, we believe that real achievement is measured not merely by trophies, but by
              the daily growth of every child: the child who overcomes reading hesitation, the team that
              demonstrates fair play on the sports ground, and the student who shows empathy to a classmate in need.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-200">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="font-bold text-white mb-1">Effort Over Perfection</div>
                <p>We celebrate persistence and improvement at every level.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="font-bold text-white mb-1">Character & Humility</div>
                <p>Success is meaningful when accompanied by modesty and gratitude.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="font-bold text-white mb-1">Inclusive Participation</div>
                <p>Every student gets the chance to perform, compete, and grow.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

