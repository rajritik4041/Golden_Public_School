import { Award, BookOpen, Users, Calendar, ShieldCheck } from "lucide-react";

interface StatItem {
  label: string;
  value: string;
  subtext: string;
  icon: typeof Calendar;
}

export default function StatCounter({
  verifiedStudents = "320+",
  verifiedTeachers = "18+",
}: {
  verifiedStudents?: string;
  verifiedTeachers?: string;
}) {
  const stats: StatItem[] = [
    {
      label: "Year of Establishment",
      value: "2015",
      subtext: "Over 10+ Years of Academic Dedication",
      icon: Calendar,
    },
    {
      label: "Grades Offered",
      value: "Classes 1–8",
      subtext: "Primary & Upper Primary Sections",
      icon: BookOpen,
    },
    {
      label: "Dedicated Educators",
      value: verifiedTeachers,
      subtext: "Qualified & Caring Teaching Staff",
      icon: Users,
    },
    {
      label: "Enrolled Scholars",
      value: verifiedStudents,
      subtext: "Active Co-educational Learners",
      icon: Award,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, idx) => {
        const Icon = stat.icon;
        return (
          <div
            key={idx}
            className="relative bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-lg transition-all duration-300 group hover:-translate-y-1"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#142D52]/5 group-hover:bg-[#142D52] flex items-center justify-center transition-colors">
                <Icon className="w-6 h-6 text-[#142D52] group-hover:text-[#F2B544] transition-colors" />
              </div>
              <span className="text-[11px] font-semibold text-[#16866B] bg-[#16866B]/10 px-2.5 py-1 rounded-full flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" />
                Verified
              </span>
            </div>

            <div className="text-3xl font-extrabold text-[#142D52] mb-1">
              {stat.value}
            </div>
            <div className="text-sm font-bold text-[#202B3C]">
              {stat.label}
            </div>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              {stat.subtext}
            </p>
          </div>
        );
      })}
    </div>
  );
}

