import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Award,
  CheckCircle,
  FileCheck,
  BrainCircuit,
  GraduationCap,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Academic Programs & Curriculum | Golden Future Public School",
  description:
    "Comprehensive academic overview of curriculum, continuous evaluation, and learning methodology at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function AcademicsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Academics", href: "/academics" }, { label: "Overview" }]}
        title="Academic Excellence & Curriculum Overview"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Curricular Philosophy"
            title="A Rigorous, Balanced & Inspiring Curriculum"
            subtitle="Fostering deep conceptual understanding, bilingual linguistic confidence, and practical analytical thinking from early childhood through Class 8."
          />

          {/* Academic Philosophy Narrative */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                Pedagogical Framework
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                Rooted in Fundamentals, Prepared for Tomorrow
              </h2>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                At Golden Future Public School, our academic framework aligns with recognized state educational
                standards and NCERT curriculum guidelines. We prioritize foundational literacy and numeracy
                as indispensable prerequisites for all higher learning.
              </p>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                Rather than encouraging superficial memorization, our instructional strategies stimulate active
                inquiry. Concepts in mathematics are illuminated through concrete examples, science principles are
                discovered through demonstrations, and language proficiency is honed through structured phonics,
                expressive reading, and regular creative composition.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs sm:text-sm">
                {[
                  "Continuous and comprehensive progress tracking",
                  "Equal emphasis on Hindi and English fluency",
                  "Activity-based mental math and logic puzzles",
                  "Experiential environmental and social science projects",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2 font-medium text-[#142D52]">
                    <CheckCircle className="w-4 h-4 text-[#16866B] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=80"
                  alt="Students engaged in classroom learning"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-[#F2B544] uppercase tracking-wider">
                    Interactive Teaching
                  </p>
                  <p className="text-sm font-bold">
                    Classrooms That Stimulate Active Participation
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Academic Divisions Section */}
          <div className="space-y-8">
            <div className="text-center max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                Our Academic Stages
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-2">
                Structured developmental milestones tailored to each age group.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Pre-Primary */}
              <div className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#16866B] bg-[#16866B]/10 px-2.5 py-1 rounded-md mb-4 inline-block">
                    Ages 3 – 5
                  </span>
                  <h4 className="text-xl font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                    Pre-Primary Wing
                  </h4>
                  <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                    Play-centered early childhood development emphasizing sensory exploration,
                    motor coordination, social adaptation, and bilingual storytelling.
                  </p>
                </div>
                <Link
                  href="/academics/pre-primary"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] transition-colors pt-4 border-t border-slate-100"
                >
                  <span>Read Stage Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Primary */}
              <div className="bg-white rounded-2xl p-7 border-2 border-[#F2B544] shadow-md flex flex-col justify-between group hover:shadow-xl transition-all">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#142D52] bg-[#F2B544] px-2.5 py-1 rounded-md mb-4 inline-block">
                    Classes 1 to 5
                  </span>
                  <h4 className="text-xl font-bold text-[#142D52] mb-2 group-hover:text-[#16866B] transition-colors">
                    Primary Education
                  </h4>
                  <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                    Core foundational skills in language, mathematics, general science, and moral science.
                    Instilling disciplined study habits and independent curiosity.
                  </p>
                </div>
                <Link
                  href="/academics/primary"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] transition-colors pt-4 border-t border-slate-100"
                >
                  <span>Read Stage Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              {/* Upper Primary */}
              <div className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm flex flex-col justify-between group hover:shadow-xl transition-all">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#142D52] bg-[#142D52]/10 px-2.5 py-1 rounded-md mb-4 inline-block">
                    Classes 6 to 8
                  </span>
                  <h4 className="text-xl font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                    Upper Primary Education
                  </h4>
                  <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                    Deep conceptual learning in Science, Mathematics, Social Studies, and Languages.
                    Focusing on critical thinking, laboratory inquiry, and presentation skills.
                  </p>
                </div>
                <Link
                  href="/academics/upper-primary"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#142D52] group-hover:text-[#F2B544] transition-colors pt-4 border-t border-slate-100"
                >
                  <span>Read Stage Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Assessment & Continuous Evaluation */}
          <div className="bg-slate-50 rounded-3xl p-8 sm:p-12 border border-slate-200">
            <h3 className="text-xl sm:text-2xl font-bold text-[#142D52] mb-4">
              Continuous & Comprehensive Evaluation
            </h3>
            <p className="text-xs sm:text-sm text-[#202B3C]/80 leading-relaxed mb-6">
              Our evaluation system measures not just periodic written test marks, but a child&apos;s holistic
              development across class participation, oral presentations, homework discipline, neatness, and
              character growth:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { title: "Formative Assessments", desc: "Regular class tests, quizzes, and concept check-ins" },
                { title: "Term Evaluations", desc: "Quarterly and half-yearly comprehensive reviews" },
                { title: "Project Work", desc: "Science models, charts, and group demonstrations" },
                { title: "Behavior & Ethics", desc: "Punctuality, peer collaboration, and assembly decorum" },
              ].map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white border border-slate-200/80">
                  <div className="text-xs font-bold text-[#142D52] mb-1">{item.title}</div>
                  <div className="text-[11px] text-slate-500">{item.desc}</div>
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

