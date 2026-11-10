import { Metadata } from "next";
import Link from "next/link";
import {
  BookOpen,
  Library,
  Trophy,
  Laptop,
  Droplets,
  ShieldCheck,
  Flame,
  Palette,
  Sparkles,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Campus Facilities & Infrastructure | Golden Future Public School",
  description:
    "Explore modern classrooms, library, playground, ICT lab, safe drinking water, and sanitation at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function FacilitiesPage() {
  const facilities = [
    {
      id: "classrooms",
      icon: BookOpen,
      title: "Well-Ventilated Classrooms",
      category: "Academic Infrastructure",
      image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&w=1000&q=80",
      description:
        "Spacious, naturally lit classrooms equipped with age-appropriate student furniture, non-reflective green boards, display charts, and optimal air circulation to ensure comfortable study throughout all seasons.",
      features: [
        "Optimal student-to-space ratio",
        "Ergonomic dual-desk seating",
        "Abundant natural light and fans",
        "Student art & project display boards",
      ],
    },
    {
      id: "library",
      icon: Library,
      title: "School Reading Library",
      category: "Learning Resources",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=1000&q=80",
      description:
        "A quiet, encouraging reading room housing a curated collection of children's literature, moral storybooks, bilingual encyclopedias, illustrated science journals, and foundational reference texts.",
      features: [
        "Extensive children's storybook collection",
        "Bilingual Hindi & English readers",
        "Dedicated weekly library reading period",
        "Quiet and comfortable reading spaces",
      ],
    },
    {
      id: "playground",
      icon: Trophy,
      title: "Sports Playground & Athletics Ground",
      category: "Physical Fitness",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=1000&q=80",
      description:
        "Open-air campus grounds for outdoor sports, morning physical training, yoga, and athletic events including sprint races, badminton, cricket practice, and team games.",
      features: [
        "Open grass track and play zone",
        "Morning PT and drill sessions",
        "Inter-house sports competitions",
        "Physical education teacher guidance",
      ],
    },
    {
      id: "ict",
      icon: Laptop,
      title: "ICT & Foundational Computer Lab",
      category: "Digital Literacy",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
      description:
        "Introducing rural students to the digital age through hands-on computer sessions, basic typing skills, educational software, and foundational understanding of technology.",
      features: [
        "Individual desktop practice terminals",
        "Basic typing, MS Paint & word processing",
        "Guided internet research under supervision",
        "Digital safety and ethics instruction",
      ],
    },
    {
      id: "drinking-water",
      icon: Droplets,
      title: "Safe Purified Drinking Water",
      category: "Health & Hygiene",
      image: "https://images.unsplash.com/photo-1548839140-29a749e1bc4e?auto=format&fit=crop&w=1000&q=80",
      description:
        "Continuous supply of clean, filtered drinking water with dedicated water coolers and purification systems inspected regularly for microbiological safety.",
      features: [
        "Multi-stage RO purification unit",
        "Stainless steel drinking fountains",
        "Regular filter servicing & testing",
        "Accessible to all age groups",
      ],
    },
    {
      id: "sanitation",
      icon: ShieldCheck,
      title: "Clean Sanitation & Restrooms",
      category: "Health & Hygiene",
      image: "https://images.unsplash.com/photo-1584697964190-705b893683f1?auto=format&fit=crop&w=1000&q=80",
      description:
        "Separate, hygienic, and well-maintained washrooms for boys, girls, and staff members, adhering strictly to sanitary health norms with continuous water supply.",
      features: [
        "Separate blocks for boys and girls",
        "Daily routine sanitization and cleaning",
        "Handwashing stations with soap",
        "Dignified privacy for all students",
      ],
    },
    {
      id: "safety",
      icon: Flame,
      title: "Campus Safety & Boundary Oversight",
      category: "Student Safety",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=80",
      description:
        "Secure perimeter boundary wall, single-entry monitored gate, visitor verification register, and emergency first-aid protocols keeping students safe during school hours.",
      features: [
        "Enclosed secure campus perimeter",
        "Visitor registration at main gate",
        "Well-stocked emergency first-aid kit",
        "Supervised student arrival and departure",
      ],
    },
    {
      id: "activity",
      icon: Palette,
      title: "Activity & Creative Arts Resource Corner",
      category: "Co-curricular Development",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=80",
      description:
        "A vibrant resource area stocked with drawing sheets, paint, model clay, mathematical charts, and basic science demonstration kits for hands-on creativity.",
      features: [
        "Arts, crafts, and origami supplies",
        "Mathematical manipulative aids & abacus",
        "Science demonstration apparatus",
        "Annual craft exhibitions",
      ],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Facilities" }]}
        title="Campus Infrastructure & Student Amenities"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Healthy & Inspiring Environment"
            title="Purpose-Built Infrastructure for Holistic Growth"
            subtitle="Explore the facilities and student amenities that support academic focus, physical wellness, and everyday joy at Golden Future Public School."
          />

          {/* Facility Detailed Grid */}
          <div className="space-y-12">
            {facilities.map((fac, idx) => {
              const Icon = fac.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={fac.id}
                  id={fac.id}
                  className={`bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm hover:shadow-lg transition-all grid grid-cols-1 lg:grid-cols-12 gap-8 items-center ${
                    isEven ? "" : "lg:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`lg:col-span-6 space-y-4 ${
                      isEven ? "" : "lg:order-2"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-[#142D52] text-[#F2B544] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                        {fac.category}
                      </span>
                    </div>

                    <h3 className="text-xl sm:text-2xl font-bold text-[#142D52]">
                      {fac.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#202B3C]/80 leading-relaxed">
                      {fac.description}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                      {fac.features.map((feat, fIdx) => (
                        <div
                          key={fIdx}
                          className="flex items-center gap-2 text-xs font-medium text-[#142D52]"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16866B] shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`lg:col-span-6 ${
                      isEven ? "" : "lg:order-1"
                    }`}
                  >
                    <div className="rounded-2xl overflow-hidden shadow-md aspect-[16/10] relative group">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={fac.image}
                        alt={fac.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Campus Visit Banner */}
          <div className="bg-[#142D52] text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Visit Our Campus in Person
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-6 leading-relaxed">
              We warmly encourage parents to tour our classrooms, playground, and student facilities during
              office visiting hours (10:00 AM – 1:00 PM).
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#F2B544] text-[#142D52] hover:bg-[#d49826] transition-colors shadow-md"
            >
              <span>Get Directions to Campus</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

