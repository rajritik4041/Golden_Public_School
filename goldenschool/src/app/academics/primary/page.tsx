import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  CheckCircle,
  Calculator,
  Languages,
  Globe2,
  Cpu,
  HeartHandshake,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Primary Education (Classes 1 to 5) | Golden Future Public School",
  description:
    "Primary school curriculum, learning objectives, and teaching methods for Classes 1 to 5 at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function PrimaryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "Academics", href: "/academics" },
          { label: "Primary Education (1-5)" },
        ]}
        title="Primary Education (Classes 1 to 5)"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Foundational Stage"
            title="Building Robust Foundations in Classes 1–5"
            subtitle="Fostering deep linguistic comprehension, mathematical logic, and scientific curiosity in the most critical formative school years."
          />

          {/* Core Stage Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold text-[#142D52] uppercase tracking-wider bg-[#142D52]/10 px-3 py-1 rounded-full">
                Core Academic Stage
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                From Curiosity to Competence
              </h2>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                The Primary Wing at Golden Future Public School caters to children during their most impressionable
                cognitive years. Our goal is to nurture independent learners who read with comprehension,
                compute with accuracy, express themselves with clarity, and interact with peers courteously.
              </p>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                We combine structured blackboard pedagogy with interactive worksheets, audio-visual storytelling,
                and regular quizzes that turn complex ideas into accessible, joyful learning moments.
              </p>

              <div className="pt-2">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#142D52] hover:bg-[#0c1c33] px-6 py-3 rounded-xl shadow-md transition-all"
                >
                  <span>Enquire for Primary Admission</span>
                  <ArrowRight className="w-4 h-4 text-[#F2B544]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80"
                  alt="Primary class students writing in notebooks"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Subjects Taught */}
          <div className="space-y-6">
            <h3 className="text-xl sm:text-2xl font-bold text-[#142D52]">
              Subjects & Curricular Domains
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  icon: Languages,
                  name: "English Language & Literature",
                  desc: "Phonics, grammar fundamentals, reading comprehension, handwriting, and conversational practice.",
                },
                {
                  icon: Languages,
                  name: "Hindi Language & Vyakaran",
                  desc: "Matra mastery, vocabulary enrichment, prose, poetry recitation, and moral storytelling.",
                },
                {
                  icon: Calculator,
                  name: "Mathematics & Mental Arithmetic",
                  desc: "Addition, subtraction, multiplication tables, fractions, geometric shapes, and practical word problems.",
                },
                {
                  icon: Globe2,
                  name: "Environmental Studies (EVS)",
                  desc: "Understanding nature, family systems, plants, animals, weather, civic duties, and personal hygiene.",
                },
                {
                  icon: Cpu,
                  name: "Computer & ICT Basics",
                  desc: "Introduction to computers, parts, keyboarding, safe mouse handling, and interactive learning games.",
                },
                {
                  icon: HeartHandshake,
                  name: "Moral Science & General Knowledge",
                  desc: "Instilling truthfulness, national pride, environmental responsibility, and awareness of current affairs.",
                },
              ].map((subj, idx) => {
                const Icon = subj.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-[#142D52]/10 text-[#142D52] flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-[#142D52] mb-1.5">
                      {subj.name}
                    </h4>
                    <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                      {subj.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Teaching Approach */}
          <div className="bg-[#142D52] text-white rounded-3xl p-8 sm:p-12">
            <h3 className="text-xl sm:text-2xl font-bold mb-4 text-[#F2B544]">
              Our Primary Teaching Approach
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs sm:text-sm text-slate-200">
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1.5">Individual Attention</h4>
                <p>Ensuring that quiet or hesitant students receive patient teacher encouragement and doubt clearing.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1.5">Hands-On Learning</h4>
                <p>Using real objects, abacus counters, charts, and flashcards to make concepts vivid and memorable.</p>
              </div>
              <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                <h4 className="font-bold text-white mb-1.5">Regular Parent Updates</h4>
                <p>Communicating student progress, homework diaries, and quarterly assessments transparently.</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

