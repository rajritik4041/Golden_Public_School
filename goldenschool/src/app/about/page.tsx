import { Metadata } from "next";
import Link from "next/link";
import {
  ShieldCheck,
  Calendar,
  GraduationCap,
  Award,
  BookOpen,
  Target,
  Compass,
  CheckCircle2,
  Users,
  MapPin,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "About Our School | Golden Future Public School, Madhupur",
  description:
    "Learn about the history, educational philosophy, and campus overview of Golden Future Public School in Madhupur, Robertsganj, Sonbhadra. Established in 2015.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "About Us", href: "/about" }, { label: "About School" }]}
        title="About Golden Future Public School"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Section 1: Institutional Profile & Overview */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                Institutional Profile
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#142D52] leading-tight">
                Nurturing Academic Excellence & Moral Character Since 2015
              </h2>

              <p className="text-sm sm:text-base text-[#202B3C]/80 leading-relaxed">
                <strong>Golden Future Public School</strong> is a premier co-educational school situated in
                the peaceful rural-urban locale of <strong>Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh</strong>.
                Established in <strong>2015</strong> and officially registered under <strong>UDISE Code 09700319516</strong>,
                our institution was established with a clear mandate: to provide accessible, high-caliber, value-rich
                education to young learners across Classes 1 through 8.
              </p>

              <p className="text-sm sm:text-base text-[#202B3C]/80 leading-relaxed">
                Over the past decade, the school has evolved into a trusted seat of learning where traditional
                values of respect, honesty, and diligence harmoniously blend with modern pedagogy, English medium
                communication, and active co-curricular engagement.
              </p>

              {/* Verified Key Data Table */}
              <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-sm space-y-3 text-xs sm:text-sm">
                <h4 className="font-bold text-[#142D52] text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#16866B]" />
                  Verified Institutional Registry
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-2 gap-x-4 text-xs">
                  <div>
                    <span className="text-slate-500">School Name:</span>{" "}
                    <strong className="text-[#142D52]">Golden Future Public School</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">UDISE Code:</span>{" "}
                    <strong className="text-[#142D52]">09700319516</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Establishment Year:</span>{" "}
                    <strong className="text-[#142D52]">2015</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Academic Structure:</span>{" "}
                    <strong className="text-[#142D52]">Classes 1 to 8 (Co-ed)</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Medium of Instruction:</span>{" "}
                    <strong className="text-[#142D52]">English Medium (as registered)</strong>
                  </div>
                  <div>
                    <span className="text-slate-500">Head of Institution:</span>{" "}
                    <strong className="text-[#142D52]">{SCHOOL_INFO.leadership.headName}</strong>
                  </div>
                  <div className="sm:col-span-2">
                    <span className="text-slate-500">Campus Location:</span>{" "}
                    <strong className="text-[#142D52]">Madhupur, Bat Bantara, Robertsganj, Sonbhadra – 231216</strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Campus Photograph with Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80"
                  alt="Golden Future School Campus"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <p className="text-xs font-semibold text-[#F2B544] uppercase tracking-wider">
                    Serene Campus Environment
                  </p>
                  <p className="text-sm font-bold">
                    Safe, Green & Inspiring Space for Learners
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Educational Philosophy */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-sm">
            <SectionHeader
              badge="Our Ethos"
              title="Educational Philosophy"
              subtitle="We believe that schooling should touch both the mind and the heart."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#142D52]/10 flex items-center justify-center text-[#142D52]">
                  <BookOpen className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#142D52]">
                  Inquiry-Driven Learning
                </h3>
                <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed">
                  We encourage children to ask &quot;why&quot; and &quot;how&quot;. Learning goes beyond rote textbook
                  passages to meaningful conceptual comprehension and hands-on demonstrations.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#F2B544]/20 flex items-center justify-center text-[#d49826]">
                  <Heart className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#142D52]">
                  Character & Moral Values
                </h3>
                <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed">
                  Knowledge without character is incomplete. We emphasize humility, honesty, environmental stewardship,
                  respect for elders, and empathy towards fellow students.
                </p>
              </div>

              <div className="space-y-3">
                <div className="w-12 h-12 rounded-xl bg-[#16866B]/15 flex items-center justify-center text-[#16866B]">
                  <Users className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-[#142D52]">
                  Inclusive & Caring Guidance
                </h3>
                <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed">
                  Every child learns at their own pace. Our educators maintain patient one-on-one attention,
                  identifying learning difficulties early and building confidence in every child.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Core Objectives */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <span className="text-xs font-bold text-[#F2B544] uppercase tracking-wider bg-[#142D52] px-3 py-1 rounded-full">
                Institutional Goals
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                Our Core Objectives
              </h3>
              <p className="text-sm text-[#202B3C]/80 leading-relaxed">
                Golden Future Public School sets benchmarks in foundational education to guarantee that our graduates
                excel in higher academic levels:
              </p>

              <div className="space-y-3 pt-2">
                {[
                  "To build bilingual reading, writing, and conversational mastery in English and Hindi.",
                  "To nurture strong logical reasoning and mental mathematics proficiency.",
                  "To cultivate scientific temperament through real-life observations and projects.",
                  "To promote physical wellness, teamwork, and athletic discipline through outdoor sports.",
                  "To bridge rural and modern educational resources through ICT and digital literacy.",
                ].map((obj, i) => (
                  <div key={i} className="flex items-start gap-3 text-xs sm:text-sm text-[#202B3C]">
                    <CheckCircle2 className="w-4 h-4 text-[#16866B] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#142D52] to-[#0c1c33] text-white space-y-6">
              <h4 className="text-xl font-bold text-[#F2B544]">
                A Decade of Service (2015 – 2026)
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                From our initial batch in 2015 to our current vibrant student body, Golden Future has consistently
                remained dedicated to the children and parents of Madhupur and Sonbhadra.
              </p>
              <div className="pt-2 flex items-center gap-4">
                <Link
                  href="/admissions"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#F2B544] text-[#142D52] hover:bg-[#d49826] transition-colors"
                >
                  Admissions Process
                </Link>
                <Link
                  href="/about/faculty"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  Meet Faculty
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

