import { Metadata } from "next";
import { Quote, Sparkles, BookOpen, Heart, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import { SCHOOL_INFO } from "@/lib/school-data";

export const metadata: Metadata = {
  title: "Principal's Message | Golden Future Public School, Madhupur",
  description:
    "Read the welcome message and pedagogical philosophy from the School Head of Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function PrincipalMessagePage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "About Us", href: "/about" },
          { label: "Principal's Message" },
        ]}
        title="Message from the School Head"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Leadership Banner Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-slate-100 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#F2B544]/10 rounded-bl-full pointer-events-none" />

            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start mb-8 pb-8 border-b border-slate-100">
              <div className="relative shrink-0">
                <div className="w-40 h-40 sm:w-48 sm:h-48 rounded-2xl overflow-hidden shadow-lg border-4 border-[#142D52]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80"
                    alt={SCHOOL_INFO.leadership.headName}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 bg-[#142D52] text-[#F2B544] text-[10px] font-black uppercase tracking-wider px-3 py-0.5 rounded-full whitespace-nowrap border border-[#F2B544]">
                  School Leadership
                </div>
              </div>

              <div className="space-y-2 text-center md:text-left">
                <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full">
                  From the Desk of the Head of School
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[#142D52]">
                  &quot;Every Child Holds a Spark of Greatness.&quot;
                </h1>
                <p className="text-sm font-bold text-[#142D52]">
                  {SCHOOL_INFO.leadership.headName}
                </p>
                <p className="text-xs text-slate-500">
                  {SCHOOL_INFO.leadership.headTitle} • Golden Future Public School, Madhupur
                </p>
              </div>
            </div>

            {/* Letter Content */}
            <div className="space-y-5 text-sm sm:text-base text-[#202B3C]/85 leading-relaxed">
              <p>
                Dear Parents, Guardians, and Well-Wishers,
              </p>

              <p>
                It is my privilege and immense pleasure to welcome you to <strong>Golden Future Public School, Madhupur</strong>.
                Since opening our doors in <strong>2015</strong>, our steadfast mission has been to ignite a lifelong passion
                for learning in every child who walks through our gates.
              </p>

              <p>
                Primary and upper primary schooling forms the bedrock of a child&apos;s intellectual and moral architecture.
                During these foundational years (Classes 1 to 8), habits of curiosity, reading fluency, analytical thinking,
                and social empathy take root. At Golden Future, we are committed to making these formative years rich,
                challenging, and filled with joyful discovery.
              </p>

              <blockquote className="my-6 p-6 rounded-2xl bg-slate-50 border-l-4 border-[#F2B544] italic text-[#142D52] font-medium text-sm sm:text-base">
                &quot;True education must not merely prepare students to pass examinations; it must empower them to live
                with self-discipline, solve problems with creativity, and serve society with compassion and honor.&quot;
              </blockquote>

              <p>
                Our teachers work tirelessly to ensure that no child feels left behind. We encourage students to ask questions,
                explore science projects, participate enthusiastically in sports, and celebrate India&apos;s rich cultural
                heritage. At the same time, we place paramount importance on discipline, cleanliness, and mutual respect.
              </p>

              <p>
                I warmly invite you to visit our campus, observe our classrooms, and partner with us in nurturing your child&apos;s
                bright future. Together, we can shape leaders of tomorrow who will make Madhupur and our nation proud.
              </p>

              {/* Signature Area */}
              <div className="pt-8 mt-8 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="font-serif italic text-xl text-[#142D52] font-bold mb-1">
                    {SCHOOL_INFO.leadership.headName}
                  </div>
                  <p className="text-xs font-semibold text-[#142D52]">
                    Head of School & Administrator
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Golden Future Public School, Madhupur (Sonbhadra)
                  </p>
                </div>

                <div className="text-right sm:text-right text-xs text-slate-400">
                  <p>UDISE: 09700319516</p>
                  <p>Estd. 2015</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

