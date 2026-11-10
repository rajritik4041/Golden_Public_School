import { Metadata } from "next";
import { Users, GraduationCap, Award, BookOpen, Heart, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import { getFaculty } from "@/lib/storage";

export const metadata: Metadata = {
  title: "Our Faculty & Teaching Team | Golden Future Public School",
  description:
    "Meet our passionate and dedicated teachers and academic coordinators at Golden Future Public School, Madhupur, Sonbhadra.",
};

export default function FacultyPage() {
  const facultyList = getFaculty();

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[
          { label: "About Us", href: "/about" },
          { label: "Our Faculty" },
        ]}
        title="Our Dedicated Teaching Team"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          <SectionHeader
            badge="Educator Mentorship"
            title="The Heart of Golden Future"
            subtitle="Meet the passionate educators and mentors who make learning engaging, accessible, and inspiring every single day."
          />

          {/* Faculty Overview Banner */}
          <div className="bg-[#142D52] rounded-3xl p-8 sm:p-10 text-white grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#F2B544]/20 text-[#F2B544] flex items-center justify-center shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Qualified Subject Specialists</h4>
                <p className="text-xs text-slate-300">Trained educators across Science, Math, Languages & Arts</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#16866B]/20 text-[#16866B] flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Individualized Care</h4>
                <p className="text-xs text-slate-300">Maintaining supportive teacher-to-student mentoring</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-white/10 text-white flex items-center justify-center shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm">Continuous Professional Growth</h4>
                <p className="text-xs text-slate-300">Regular pedagogical workshops & skill refreshers</p>
              </div>
            </div>
          </div>

          {/* Faculty Profile Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facultyList.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group hover:-translate-y-1 flex flex-col"
              >
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={teacher.imageUrl}
                    alt={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="inline-block px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#F2B544] text-[#142D52] mb-1">
                      {teacher.subject}
                    </span>
                    <h3 className="text-base font-bold leading-tight">
                      {teacher.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="text-xs font-semibold text-[#16866B] mb-2">
                      {teacher.designation}
                    </div>
                    <p className="text-xs text-[#202B3C]/75 leading-relaxed">
                      {teacher.bio}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 text-[11px] text-slate-400 font-medium flex items-center justify-between">
                    <span>{teacher.experience}</span>
                    <span className="text-[#142D52] font-semibold">Madhupur Campus</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

