import { Metadata } from "next";
import Link from "next/link";
import {
  Trophy,
  Palette,
  Music,
  Award,
  Sparkles,
  Calendar,
  CheckCircle2,
  ArrowRight,
  Flame,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";

export const metadata: Metadata = {
  title: "Co-Curricular Activities & Sports | Golden Future Public School",
  description:
    "Explore sports, cultural events, science exhibitions, celebrations, and art workshops at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function ActivitiesPage() {
  const activityCategories = [
    {
      title: "Sports, Athletics & Yoga",
      icon: Trophy,
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=800&q=80",
      description:
        "Physical training is an everyday cornerstone. Students participate in sprint races, long jump, badminton, cricket, kho-kho, and morning yoga drills that cultivate endurance and team spirit.",
      events: ["Annual Athletic Meet", "Inter-House Cricket League", "Weekly Yoga & Drill Sessions", "Tug-of-War & Relay Contests"],
    },
    {
      title: "Cultural Programs & Drama",
      icon: Music,
      image: "https://images.unsplash.com/photo-1607453998774-d533f65dac99?auto=format&fit=crop&w=800&q=80",
      description:
        "Fostering stage presence and creative expression through traditional folk dances, patriotic plays, poetry recitations, and choir singing during key festivals and school celebrations.",
      events: ["Annual Cultural Gathering", "Patriotic Skits & Recitation", "Folk Dance Presentations", "Musical Chorus"],
    },
    {
      title: "Art, Craft & Model Making",
      icon: Palette,
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80",
      description:
        "Unleashing child imagination through watercolor painting, clay modeling, greeting card crafts, rangoli design, and waste-material upcycling competitions.",
      events: ["Creative Art Workshop", "Clay Modeling Competitions", "Diwali Diya & Rangoli Making", "Origami & Papercrafts"],
    },
    {
      title: "Science & Model Exhibitions",
      icon: Sparkles,
      image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=800&q=80",
      description:
        "Encouraging young scientists to demonstrate live working models, water cycle diagrams, solar energy kits, and environmental preservation ideas.",
      events: ["Annual Science Fair", "Eco-Club Tree Plantation", "Working Model Demonstrations", "Math Puzzle Challenges"],
    },
    {
      title: "National Day Celebrations",
      icon: Flame,
      image: "https://images.unsplash.com/photo-1532375810709-75b1da00537c?auto=format&fit=crop&w=800&q=80",
      description:
        "Instilling deep civic pride and patriotism through ceremonial flag hoisting, speeches, national anthem, and student march-pasts on Independence Day and Republic Day.",
      events: ["Independence Day (15th August)", "Republic Day (26th January)", "Gandhi Jayanti Observance", "Teachers' & Children's Day"],
    },
    {
      title: "Literary Debates & Spelling Bees",
      icon: Award,
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
      description:
        "Building public speaking fluency, bilingual eloquence, and vocabulary strength through inter-class debates, extempore speeches, and spelling contests.",
      events: ["English & Hindi Elocution", "Spelling Bee Championships", "General Knowledge Quiz", "Handwriting Competitions"],
    },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Activities" }]}
        title="Co-Curricular Activities, Sports & Celebrations"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Holistic Education"
            title="Beyond the Blackboard: A Vibrant Campus Life"
            subtitle="At Golden Future, we believe true talent blossoms when academic study is balanced by artistic exploration, physical sports, and cultural celebration."
          />

          {/* Activity Category Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activityCategories.map((act, idx) => {
              const Icon = act.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group hover:-translate-y-1"
                >
                  <div className="relative h-48 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={act.image}
                      alt={act.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-[#142D52] text-[#F2B544] p-2 rounded-xl shadow">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#142D52] mb-2 group-hover:text-[#F2B544] transition-colors">
                        {act.title}
                      </h3>
                      <p className="text-xs text-[#202B3C]/75 leading-relaxed mb-4">
                        {act.description}
                      </p>

                      <div className="space-y-1.5 border-t border-slate-100 pt-3">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                          Signature Highlights:
                        </span>
                        {act.events.map((ev, eIdx) => (
                          <div key={eIdx} className="flex items-center gap-2 text-xs font-medium text-[#142D52]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#16866B] shrink-0" />
                            <span>{ev}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Photo Gallery Link */}
          <div className="bg-[#142D52] text-white rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden">
            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
              See Our Students in Action
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-6">
              Browse our verified photo gallery capturing our sports days, science fairs, celebrations, and morning assemblies.
            </p>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#F2B544] text-[#142D52] hover:bg-[#d49826] transition-colors shadow-md"
            >
              <span>Explore Photo Gallery</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

