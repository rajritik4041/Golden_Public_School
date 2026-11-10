"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Award,
  Users,
  Calendar,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  GraduationCap,
  HeartHandshake,
  Compass,
  Trophy,
  Palette,
  Laptop,
  Droplets,
  Library,
  Flame,
  ChevronRight,
  PhoneCall,
  Quote,
  Eye,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeader from "@/components/SectionHeader";
import StatCounter from "@/components/StatCounter";
import NoticeBoard from "@/components/NoticeBoard";
import GalleryLightbox from "@/components/GalleryLightbox";
import EnquiryModal from "@/components/EnquiryModal";
import { SCHOOL_INFO } from "@/lib/school-data";
import { Notice, GalleryItem } from "@/lib/storage";

export default function HomePage() {
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    // Fetch latest notices
    fetch("/api/notices?all=false")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setNotices(data);
      })
      .catch((err) => console.error("Error loading notices:", err));

    // Fetch gallery items
    fetch("/api/gallery?all=false")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setGalleryItems(data);
      })
      .catch((err) => console.error("Error loading gallery:", err));
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <main className="flex-1">
        {/* SECTION 1: HERO BANNER */}
        <section className="relative min-h-[580px] lg:min-h-[660px] flex items-center overflow-hidden bg-[#142D52]">
          {/* Background photograph with high-contrast institutional dark overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-105 transform transition-transform duration-1000"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=2000&q=85')`,
            }}
          />
          {/* Gradient overlay for text legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#0c1c33]/95 via-[#142D52]/90 to-[#142D52]/75" />

          {/* Decorative accents */}
          <div className="absolute top-1/4 -right-16 w-96 h-96 bg-[#F2B544]/15 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-20 left-10 w-80 h-80 bg-[#16866B]/20 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28 z-10">
            <div className="max-w-3xl space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#F2B544] text-xs font-semibold tracking-wide uppercase">
                <Sparkles className="w-4 h-4 text-[#F2B544]" />
                <span>Admissions Open for Session 2026–2027</span>
              </div>

              {/* Main Heading */}
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                Building Bright Minds,{" "}
                <span className="text-[#F2B544] underline decoration-[#F2B544]/40 decoration-wavy underline-offset-8">
                  Shaping Better Futures.
                </span>
              </h1>

              {/* Subheading */}
              <p className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed font-light">
                Welcome to <strong>Golden Future Public School, Madhupur</strong> — a place where
                curiosity, disciplined academic training, and moral character come together to nurture
                confident lifelong learners in Sonbhadra.
              </p>

              {/* School highlights bar */}
              <div className="pt-2 flex items-center gap-4 sm:gap-6 text-xs sm:text-sm text-slate-300 font-medium flex-wrap">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#16866B]" />
                  <span>UDISE: 09700319516</span>
                </div>
                <span className="text-slate-500">•</span>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#F2B544]" />
                  <span>Established in 2015</span>
                </div>
                <span className="text-slate-500">•</span>
                <div className="flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-[#F2B544]" />
                  <span>Classes 1 to 8 (Co-ed)</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <Link
                  href="/about"
                  className="px-6 py-3.5 rounded-xl font-bold text-[#142D52] bg-[#F2B544] hover:bg-[#d49826] transition-all text-sm shadow-lg hover:shadow-xl flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>Explore Our School</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <button
                  onClick={() => setIsEnquiryOpen(true)}
                  className="px-6 py-3.5 rounded-xl font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 backdrop-blur-md transition-all text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-[#F2B544]" />
                  <span>Online Admission Enquiry</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: SCHOOL INTRODUCTION */}
        <section className="py-16 md:py-24 bg-white relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Image with layered styling */}
              <div className="lg:col-span-5 relative">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white aspect-[4/3]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80"
                    alt="Golden Future Public School Campus"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#F2B544]">
                      Campus Grounds • Madhupur
                    </p>
                    <p className="text-sm font-bold">
                      A Peaceful Learning Atmosphere
                    </p>
                  </div>
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -bottom-6 -right-4 sm:-right-6 bg-[#142D52] text-white p-4 sm:p-5 rounded-2xl shadow-xl border-2 border-[#F2B544] flex items-center gap-3.5 max-w-xs">
                  <div className="w-10 h-10 rounded-xl bg-[#F2B544] text-[#142D52] flex items-center justify-center font-black text-lg shrink-0">
                    10+
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#F2B544]">
                      Years of Service
                    </div>
                    <div className="text-[11px] text-slate-300">
                      Nurturing young minds in Sonbhadra since 2015
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Narrative */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#142D52]/10 text-[#142D52]">
                  <GraduationCap className="w-4 h-4 text-[#F2B544]" />
                  <span>About Our Institution</span>
                </div>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#142D52] leading-tight">
                  Welcome to Golden Future Public School, Madhupur
                </h2>

                <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                  Established in <strong>2015</strong>, Golden Future Public School is a recognized co-educational
                  institution located in <strong>Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh</strong>.
                  Registered under <strong>UDISE Code 09700319516</strong>, our school is dedicated to providing high-standard
                  foundational primary and upper primary education to students of the surrounding region.
                </p>

                <p className="text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
                  We believe that every child possesses innate potential that blooms best within a supportive,
                  value-centered, and disciplined environment. With English medium instruction and a curriculum
                  focused on both academic mastery and moral grounding, we bridge the gap between quality education
                  and accessible community development.
                </p>

                {/* Highlights List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    "Registered UDISE: 09700319516",
                    "Co-educational Learning Environment",
                    "Classes 1 to 8 Recognized Offerings",
                    "Experienced and Caring Teaching Staff",
                    "Clean, Safe and Green Campus",
                    "Focus on Moral Values and Discipline",
                  ].map((feat, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#142D52]">
                      <CheckCircle className="w-4 h-4 text-[#16866B] shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4 flex items-center gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#142D52] hover:bg-[#0c1c33] px-5 py-2.5 rounded-xl transition-all shadow-md cursor-pointer"
                  >
                    <span>Read Our Story & History</span>
                    <ChevronRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/about/vision-mission"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#142D52] hover:text-[#F2B544] px-4 py-2.5 rounded-xl border border-slate-200 hover:border-[#142D52] transition-colors"
                  >
                    <span>Vision & Mission</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: SCHOOL AT A GLANCE (STATISTICS) */}
        <section className="py-12 bg-slate-50 border-y border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-8">
              <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                Institutional Facts
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-[#142D52] mt-2">
                School at a Glance
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Verified administrative information from official school records
              </p>
            </div>

            <StatCounter />
          </div>
        </section>

        {/* SECTION 4: OUR ACADEMIC DIVISIONS */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Educational Programs"
              title="Our Academic Divisions"
              subtitle="Structured academic stages designed to stimulate curiosity, cognitive reasoning, and strong foundation skills."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Card 1: Pre-Primary */}
              <div className="bg-[#FAFAF7] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=800&q=80"
                    alt="Pre-Primary Early Learning"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#F2B544] text-[#142D52] text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow">
                    Early Years
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                      Pre-Primary Foundation
                    </h3>
                    <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                      Play-based discovery, phonics introduction, interactive story sessions, and motor skill
                      activities designed to spark joy and curiosity in early learners.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-600 mb-6">
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Activity & play-centered pedagogy
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Basic bilingual vocabulary & numbers
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Creative drawing, rhymes & social skills
                      </li>
                    </ul>
                  </div>

                  <Link
                    href="/academics/pre-primary"
                    className="w-full py-2.5 px-4 text-xs font-bold text-center text-[#142D52] bg-white hover:bg-[#142D52] hover:text-white rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Learn More About Pre-Primary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Card 2: Primary Education (1-5) */}
              <div className="bg-[#FAFAF7] rounded-2xl overflow-hidden border-2 border-[#F2B544]/60 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1 relative">
                <div className="absolute top-3 right-3 z-10 bg-[#142D52] text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded shadow">
                  Core Stage
                </div>
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80"
                    alt="Primary Education Classes 1-5"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#142D52] text-[#F2B544] text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow">
                    Classes 1 to 5
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#142D52] mb-2 group-hover:text-[#16866B] transition-colors">
                      Primary Education Wing
                    </h3>
                    <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                      Building solid foundations in English language fluency, mathematical reasoning,
                      general science, environmental awareness, and moral education.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-600 mb-6">
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Strong reading, writing & grammar drill
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Conceptual arithmetic and problem-solving
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Environmental studies & art education
                      </li>
                    </ul>
                  </div>

                  <Link
                    href="/academics/primary"
                    className="w-full py-2.5 px-4 text-xs font-bold text-center text-white bg-[#142D52] hover:bg-[#0c1c33] rounded-xl transition-colors flex items-center justify-center gap-1 shadow"
                  >
                    <span>Explore Primary Curriculum</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#F2B544]" />
                  </Link>
                </div>
              </div>

              {/* Card 3: Upper Primary (6-8) */}
              <div className="bg-[#FAFAF7] rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1">
                <div className="relative h-48 overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
                    alt="Upper Primary Classes 6-8"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#16866B] text-white text-[11px] font-extrabold uppercase px-2.5 py-1 rounded-md shadow">
                    Classes 6 to 8
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                      Upper Primary Education
                    </h3>
                    <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                      Deepening conceptual knowledge across Science, Mathematics, Social Sciences,
                      Hindi, Sanskrit, and English, preparing students for senior secondary studies.
                    </p>
                    <ul className="space-y-1.5 text-xs text-slate-600 mb-6">
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Analytical science experiments & projects
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Higher arithmetic, algebra & geometry
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#16866B]" />
                        Digital literacy, computer basics & debates
                      </li>
                    </ul>
                  </div>

                  <Link
                    href="/academics/upper-primary"
                    className="w-full py-2.5 px-4 text-xs font-bold text-center text-[#142D52] bg-white hover:bg-[#142D52] hover:text-white rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1"
                  >
                    <span>Explore Upper Primary</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: MESSAGE FROM SCHOOL LEADERSHIP */}
        <section className="py-16 md:py-24 bg-[#142D52] text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#F2B544_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <SectionHeader
              badge="Guiding Voices"
              title="Words from School Leadership"
              subtitle="Committed to nurturing character, academic clarity, and holistic progress in every child."
              theme="dark"
            />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Chairman / Management Message */}
              <div className="bg-[#0c1c33]/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-10 h-10 text-[#F2B544]/60" />
                    <span className="text-[11px] uppercase tracking-wider font-bold text-[#F2B544] bg-[#F2B544]/10 px-3 py-1 rounded-full border border-[#F2B544]/20">
                      Management Message
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic mb-6">
                    &quot;Our dream when founding Golden Future Public School in 2015 was simple yet profound:
                    to bring world-class foundational education to the students of Madhupur and Robertsganj.
                    We believe true education is not merely rote memorization, but the cultivation of moral
                    integrity, critical thinking, and the confidence to dream big and act responsibly.&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      The Management Board
                    </h4>
                    <p className="text-xs text-[#F2B544]">
                      Golden Future Public School, Madhupur
                    </p>
                  </div>
                  <Link
                    href="/about/management"
                    className="text-xs font-semibold text-slate-300 hover:text-[#F2B544] flex items-center gap-1 transition-colors"
                  >
                    <span>Read More</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>

              {/* Principal / School Head Message */}
              <div className="bg-[#0c1c33]/70 backdrop-blur-md rounded-2xl p-6 sm:p-8 border border-white/10 shadow-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <Quote className="w-10 h-10 text-[#16866B]" />
                    <span className="text-[11px] uppercase tracking-wider font-bold text-[#16866B] bg-[#16866B]/10 px-3 py-1 rounded-full border border-[#16866B]/20">
                      Principal&apos;s Message
                    </span>
                  </div>

                  <p className="text-sm sm:text-base text-slate-200 leading-relaxed italic mb-6">
                    &quot;Education is the most potent instrument for personal transformation. At Golden Future,
                    every child is treated as a unique individual with distinct gifts. Our teachers take immense pride
                    in guiding students with patience, instilling discipline, and creating an atmosphere where questions
                    are celebrated and moral character is built day by day.&quot;
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-bold text-white">
                      {SCHOOL_INFO.leadership.headName}
                    </h4>
                    <p className="text-xs text-[#F2B544]">
                      {SCHOOL_INFO.leadership.headTitle} (Official Public Record)
                    </p>
                  </div>
                  <Link
                    href="/about/principal-message"
                    className="text-xs font-semibold text-slate-300 hover:text-[#F2B544] flex items-center gap-1 transition-colors"
                  >
                    <span>Read Message</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 6: WHY CHOOSE OUR SCHOOL? */}
        <section className="py-16 md:py-24 bg-[#FAFAF7]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="The Golden Advantage"
              title="Why Parents Choose Our School"
              subtitle="We combine disciplined academics with compassionate care to prepare students for academic excellence and life."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {[
                {
                  icon: Compass,
                  title: "Inspiring Learning Atmosphere",
                  desc: "A calm, peaceful campus with spacious classrooms, encouraging active engagement and intellectual curiosity without unnecessary distraction.",
                },
                {
                  icon: Users,
                  title: "Experienced Teaching Team",
                  desc: "Dedicated educators trained to mentor children individually, ensuring conceptual mastery and patient doubt resolution.",
                },
                {
                  icon: BookOpen,
                  title: "Holistic Academic Development",
                  desc: "Balanced curriculum covering core languages, mathematical thinking, scientific inquiry, environmental studies, and creative arts.",
                },
                {
                  icon: Trophy,
                  title: "Co-curricular & Sports Activities",
                  desc: "Regular sports events, cultural programs, debates, and annual celebrations that build teamwork, confidence, and leadership.",
                },
                {
                  icon: HeartHandshake,
                  title: "Values, Morals & Discipline",
                  desc: "Emphasis on traditional Indian values, mutual respect, punctuality, integrity, and social responsibility from early childhood.",
                },
                {
                  icon: ShieldCheck,
                  title: "Safe & Welcoming Campus",
                  desc: "Monitored campus with clean drinking water, separated sanitation facilities, and continuous administrative oversight.",
                },
              ].map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#142D52]/5 group-hover:bg-[#142D52] flex items-center justify-center mb-5 transition-colors">
                      <Icon className="w-6 h-6 text-[#142D52] group-hover:text-[#F2B544] transition-colors" />
                    </div>
                    <h3 className="text-base sm:text-lg font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* SECTION 7: OUR FACILITIES */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Campus Infrastructure"
              title="Modern Campus & Facilities"
              subtitle="Well-maintained facilities designed to make everyday school life productive, healthy, and enjoyable."
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: BookOpen,
                  title: "Spacious Classrooms",
                  image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=600&q=80",
                  desc: "Airy, well-lit classrooms equipped with ergonomic seating and modern blackboards.",
                },
                {
                  icon: Library,
                  title: "School Library",
                  image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=600&q=80",
                  desc: "Storybooks, encyclopedias, bilingual readers, and textbooks fostering reading habits.",
                },
                {
                  icon: Trophy,
                  title: "Sports Playground",
                  image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=600&q=80",
                  desc: "Dedicated outdoor open ground for cricket, athletics, yoga, and physical training.",
                },
                {
                  icon: Laptop,
                  title: "ICT & Digital Learning",
                  image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=600&q=80",
                  desc: "Foundational computer literacy classes teaching digital awareness and keyboarding.",
                },
                {
                  icon: Droplets,
                  title: "Safe Drinking Water",
                  image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=600&q=80",
                  desc: "Clean, regularly tested filtered drinking water available throughout the school day.",
                },
                {
                  icon: ShieldCheck,
                  title: "Sanitation & Hygiene",
                  image: "https://images.unsplash.com/photo-1584697964190-705b893683f1?auto=format&fit=crop&w=600&q=80",
                  desc: "Dedicated, hygienic restrooms for boys and girls, maintained with daily cleaning.",
                },
                {
                  icon: Flame,
                  title: "Safety & Security",
                  image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80",
                  desc: "Monitored campus boundary, visitor registration, and clear emergency safety drills.",
                },
                {
                  icon: Palette,
                  title: "Activity & Craft Corner",
                  image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
                  desc: "Creative space for painting, model-making, and science project demonstrations.",
                },
              ].map((fac, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl overflow-hidden bg-[#FAFAF7] border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col group"
                >
                  <div className="relative h-40 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={fac.image}
                      alt={fac.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <h3 className="absolute bottom-3 left-3 text-sm font-bold text-white">
                      {fac.title}
                    </h3>
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                      {fac.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 text-center">
              <Link
                href="/facilities"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-white bg-[#142D52] hover:bg-[#0c1c33] px-6 py-3 rounded-xl shadow-md transition-all cursor-pointer"
              >
                <span>View Comprehensive Facilities Guide</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 8: ACTIVITIES & EVENTS PREVIEW */}
        <section className="py-16 md:py-24 bg-slate-50 border-t border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-bold text-[#F2B544] uppercase tracking-wider bg-[#142D52] px-3 py-1 rounded-full">
                  Campus Life
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#142D52] mt-2">
                  Activities, Sports & Celebrations
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
                  Life at Golden Future is vibrant! Our students discover their passions through sports,
                  festivals, debates, and annual celebrations.
                </p>
              </div>

              <Link
                href="/activities"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#142D52] hover:text-[#F2B544] bg-white border border-slate-200 hover:border-[#142D52] px-4 py-2.5 rounded-xl transition-all self-start md:self-end"
              >
                <span>Explore All Activities</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  badge: "Annual Sports",
                  title: "Athletic Meets & Games",
                  date: "Winter Term",
                  image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80",
                  desc: "Track races, long jump, badminton, and team games building healthy habits and sporting spirit.",
                },
                {
                  badge: "Cultural Fest",
                  title: "Drama, Dance & Singing",
                  date: "Festive Observances",
                  image: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=800&q=80",
                  desc: "Traditional Indian folk performances, patriotic drama, poetry recitations, and musical chorus.",
                },
                {
                  badge: "Academic Clubs",
                  title: "Science Fair & Exhibitions",
                  date: "Term Projects",
                  image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
                  desc: "Working models, environmental posters, craft exhibitions, and hands-on demonstrations.",
                },
              ].map((ev, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ev.image}
                      alt={ev.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#142D52] text-[#F2B544] text-[11px] font-bold px-2.5 py-1 rounded-md shadow">
                      {ev.badge}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="text-xs text-slate-400 font-medium mb-1">
                        {ev.date}
                      </div>
                      <h3 className="text-base font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                        {ev.title}
                      </h3>
                      <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                        {ev.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: LATEST NOTICES & ANNOUNCEMENTS */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Left Column: Heading & Info */}
              <div className="lg:col-span-5 space-y-4">
                <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                  Official Communication
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#142D52] leading-tight">
                  Notice Board & Circulars
                </h2>
                <p className="text-sm text-[#202B3C]/80 leading-relaxed">
                  Stay updated with official school circulars, examination schedules, holiday declarations,
                  admission announcements, and upcoming events.
                </p>

                <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80 text-amber-900 text-xs space-y-2">
                  <div className="flex items-center gap-2 font-bold text-amber-950 text-sm">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    <span>Admission Circular 2026-27</span>
                  </div>
                  <p>
                    Registrations for Classes 1 through 8 are currently ongoing. Parents are requested to visit
                    the school administrative office with child birth certificate, Aadhaar, and recent photographs.
                  </p>
                  <button
                    onClick={() => setIsEnquiryOpen(true)}
                    className="inline-block font-bold text-[#142D52] hover:underline pt-1 cursor-pointer"
                  >
                    Submit Online Admission Enquiry →
                  </button>
                </div>
              </div>

              {/* Right Column: Dynamic Notice Board List */}
              <div className="lg:col-span-7">
                <NoticeBoard notices={notices} limit={4} showAllLink={true} />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 10: PHOTO GALLERY PREVIEW */}
        <section className="py-16 md:py-24 bg-[#FAFAF7] border-t border-slate-200/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs font-bold text-[#142D52] uppercase tracking-wider bg-[#142D52]/10 px-3 py-1 rounded-full">
                  Visual Tour
                </span>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#142D52] mt-2">
                  Moments at Golden Future
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Click any photograph to view in high definition.
                </p>
              </div>

              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#142D52] hover:text-[#F2B544] bg-white border border-slate-200 hover:border-[#142D52] px-4 py-2.5 rounded-xl transition-all self-start sm:self-end"
              >
                <span>View Full Photo Gallery ({galleryItems.length})</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Masonry / Grid Preview */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {galleryItems.slice(0, 6).map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-200 cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                  <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity bg-black/50 text-white p-2 rounded-full backdrop-blur-xs">
                    <Eye className="w-4 h-4" />
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#F2B544] text-[#142D52] mb-1">
                      {item.category}
                    </span>
                    <h3 className="text-sm font-bold truncate">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 11: TESTIMONIALS / COMMUNITY VOICES */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              badge="Community Trust"
              title="Parent Reflections & Student Growth"
              subtitle="What parents and community members share about the learning environment at Golden Future Public School."
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  quote:
                    "The teachers at Golden Future Public School pay careful attention to foundational reading and arithmetic. My daughter has become noticeably more confident in speaking English and doing homework independently.",
                  author: "Parent of Class 4 Student",
                  location: "Madhupur, Sonbhadra",
                  badge: "Parent Feedback",
                },
                {
                  quote:
                    "What impressed me most is the emphasis on moral discipline and punctuality. The school maintains a clean and respectful atmosphere, and the administrative staff is always approachable.",
                  author: "Parent of Class 7 Student",
                  location: "Robertsganj Area",
                  badge: "Parent Feedback",
                },
                {
                  quote:
                    "Finding a school that combines proper English medium learning with rooted cultural values in our area has been a blessing. The co-curricular activities and annual sports keep the children excited to attend school every day.",
                  author: "Guardian of Class 2 Student",
                  location: "Bat Bantara",
                  badge: "Community Reflection",
                },
              ].map((testi, idx) => (
                <div
                  key={idx}
                  className="p-7 rounded-2xl bg-[#FAFAF7] border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1 text-[#F2B544]">
                        {[...Array(5)].map((_, i) => (
                          <span key={i} className="text-base font-bold">★</span>
                        ))}
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide">
                        {testi.badge}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#202B3C]/80 leading-relaxed italic mb-6">
                      &quot;{testi.quote}&quot;
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200/60">
                    <h4 className="text-sm font-bold text-[#142D52]">
                      {testi.author}
                    </h4>
                    <p className="text-xs text-slate-500">
                      {testi.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 12: ADMISSION CTA */}
        <section className="py-16 md:py-20 bg-gradient-to-r from-[#142D52] via-[#1e4175] to-[#142D52] text-white relative overflow-hidden">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[#F2B544]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#F2B544] text-[#142D52] mb-4">
              Session 2026–2027 Admissions
            </span>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4">
              Give Your Child a Bright Beginning.
            </h2>

            <p className="text-base sm:text-lg text-slate-200 max-w-2xl mx-auto mb-8 font-light leading-relaxed">
              Enrol your child at Golden Future Public School, Madhupur. Experience an encouraging
              environment that nurtures character, intellect, and creativity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={() => setIsEnquiryOpen(true)}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-[#142D52] bg-[#F2B544] hover:bg-[#d49826] transition-all text-sm shadow-xl flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Submit Admission Enquiry</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <Link
                href="/contact"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-white bg-white/10 hover:bg-white/20 border border-white/25 transition-all text-sm flex items-center justify-center gap-2"
              >
                <span>Visit Campus / Contact School</span>
              </Link>
            </div>

            <div className="mt-8 text-xs text-slate-300 flex items-center justify-center gap-6 flex-wrap">
              <span>UDISE Code: 09700319516</span>
              <span>•</span>
              <span>Classes 1 to 8 Recognized</span>
              <span>•</span>
              <span>Madhupur, Robertsganj, Sonbhadra</span>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {/* Lightbox for Gallery */}
      <GalleryLightbox
        items={galleryItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() =>
          setLightboxIndex((prev) =>
            prev !== null
              ? (prev - 1 + galleryItems.length) % galleryItems.length
              : null
          )
        }
        onNext={() =>
          setLightboxIndex((prev) =>
            prev !== null ? (prev + 1) % galleryItems.length : null
          )
        }
      />

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </div>
  );
}
