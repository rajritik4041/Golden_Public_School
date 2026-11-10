import { Metadata } from "next";
import Link from "next/link";
import { Sparkles, Palette, Music, Smile, Heart, CheckCircle2, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Pre-Primary Wing | Early Childhood Learning | Golden Future Public School",
  description:
    "Early childhood education, play-based learning, phonics, and motor skill development at Golden Future Public School, Madhupur.",
};

export default function PrePrimaryPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "Academics", href: "/academics" },
          { label: "Pre-Primary Wing" },
        ]}
        title="Pre-Primary & Early Learning Wing"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Early Childhood"
            title="Where Curiosity Begins with Joy"
            subtitle="Creating a nurturing, playful environment where toddlers develop social warmth, language foundation, and creative confidence."
          />

          {/* Intro Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold text-[#F2B544] uppercase tracking-wider bg-[#142D52] px-3 py-1 rounded-full">
                Play-Way Methodology
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                Gentle First Steps into the World of Learning
              </h2>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                The Pre-Primary section at Golden Future Public School is thoughtfully designed as an extension
                of home — a cheerful, colorful, and loving space where children transition smoothly into formal
                schooling without fear or pressure.
              </p>

              <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                Through interactive play, rhyme recitations, storytelling, building blocks, and sensory exercises,
                we introduce foundational phonics and numbers in a delightfully natural manner.
              </p>

              <div className="space-y-2.5 pt-2">
                {[
                  "Safe, child-friendly classrooms with engaging toys and picture books",
                  "Phonics-based English and Hindi letter recognition",
                  "Fine and gross motor skills development through clay, coloring, and games",
                  "Encouraging polite manners, sharing, empathy, and listening skills",
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#142D52]">
                    <CheckCircle2 className="w-4 h-4 text-[#16866B] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Link
                  href="/admissions"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#142D52] hover:bg-[#0c1c33] px-6 py-3 rounded-xl shadow-md transition-all"
                >
                  <span>Enrol in Pre-Primary (2026-27)</span>
                  <ArrowRight className="w-4 h-4 text-[#F2B544]" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3] relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1000&q=80"
                  alt="Pre-primary child engaging with learning toys"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Pillars of Pre-Primary */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Smile,
                title: "Language & Phonics",
                desc: "Letter sounds, rhymes, bilingual vocabulary, and listening to moral tales.",
              },
              {
                icon: Sparkles,
                title: "Numeracy & Shapes",
                desc: "Counting objects, identifying colors, matching patterns, and spatial awareness.",
              },
              {
                icon: Palette,
                title: "Art & Creativity",
                desc: "Finger painting, paper folding, drawing, and expressing imagination freely.",
              },
              {
                icon: Music,
                title: "Movement & Music",
                desc: "Action songs, rhythm games, outdoor play, and coordination exercises.",
              },
            ].map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-lg transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#F2B544]/20 text-[#142D52] flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-[#d49826]" />
                  </div>
                  <h3 className="text-base font-bold text-[#142D52] mb-1.5">{p.title}</h3>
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

