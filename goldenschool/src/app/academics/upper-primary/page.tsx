import { Metadata } from "next";
import Link from "next/link";
import {
  BrainCircuit,
  CheckCircle,
  Microscope,
  Binary,
  Compass,
  FileCode2,
  Trophy,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Upper Primary Education (Classes 6 to 8) | Golden Future Public School",
  description:
    "Advanced middle school curriculum, conceptual science, mathematics, and critical thinking for Classes 6 to 8 at Golden Future Public School, Madhupur.",
};

export default function UpperPrimaryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "Academics", href: "/academics" },
          { label: "Upper Primary (6-8)" },
        ]}
        title="Upper Primary Education (Classes 6 to 8)"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Middle School Stage"
            title="Deepening Conceptual Rigor in Classes 6–8"
            subtitle="Transitioning from foundational learning to analytical reasoning, scientific experimentation, and independent research."
          />

          {/* Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                Analytical Growth
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                Preparing Confident Thinkers for Higher Education
              </h2>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                The Upper Primary section (Classes 6 through 8) bridges early childhood learning with senior
                secondary demands. At this stage, subjects branch out into specialized domains — General Science
                evolves into Physics, Chemistry, and Biology fundamentals, while Mathematics delves into Algebra,
                Geometry, and Data Handling.
              </p>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                Students are mentored to write research assignments, debate contemporary social issues, conduct
                safe science experiments, and present creative solutions to real-world challenges.
              </p>

              <div className="pt-2">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#142D52] hover:bg-[#0c1c33] px-6 py-3 rounded-xl shadow-md transition-all"
                >
                  <span>Enrol in Upper Primary Classes</span>
                  <ArrowRight className="w-4 h-4 text-[#F2B544]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                  alt="Upper primary students collaborating on study table"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Academic Pillars in Upper Primary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Microscope,
                title: "Inquiry-Based Science",
                desc: "Exploring electricity, optics, living organisms, plant anatomy, and matter through live demonstration models.",
              },
              {
                icon: Binary,
                title: "Advanced Mathematics",
                desc: "Mastering linear equations, exponents, rational numbers, area-perimeter theorems, and algebraic identities.",
              },
              {
                icon: Compass,
                title: "Integrated Social Sciences",
                desc: "Indian history, democratic institutions, physical geography, weather patterns, and economic resources.",
              },
              {
                icon: FileCode2,
                title: "Digital & Computer Literacy",
                desc: "Document drafting, spreadsheets, basic algorithms, internet research ethics, and presentation software.",
              },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#142D52] text-[#F2B544] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-base font-bold text-[#142D52] mb-1.5">{p.title}</h4>
                  <p className="text-xs text-[#202B3C]/75 leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

