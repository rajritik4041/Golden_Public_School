import Link from "next/link";
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  ShieldCheck,
  ChevronRight,
  Sparkles,
  Lock,
} from "lucide-react";
import { SCHOOL_INFO } from "@/lib/school-data";

export default function Footer() {
  return (
    <footer className="bg-[#0c1c33] text-slate-300 pt-16 pb-8 border-t-4 border-[#F2B544] relative overflow-hidden">
      {/* Decorative ambient glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F2B544]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#16866B]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-slate-800">
          {/* Col 1: School Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-[#142D52] flex items-center justify-center text-[#F2B544] border-2 border-[#F2B544] shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="text-base font-extrabold text-white uppercase tracking-tight block">
                  Golden Future
                </span>
                <span className="text-xs font-semibold text-[#F2B544] tracking-wider uppercase block">
                  Public School • Madhupur
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              Empowering young minds through quality rural and semi-urban education,
              strong character values, and foundational learning since 2015.
            </p>

            <div className="space-y-1.5 pt-2 text-xs">
              <div className="flex items-center gap-2 text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#16866B] shrink-0" />
                <span>UDISE Code: <strong className="text-white">09700319516</strong></span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Sparkles className="w-4 h-4 text-[#F2B544] shrink-0" />
                <span>Established: <strong className="text-white">2015</strong> (Co-Ed English Medium)</span>
              </div>
            </div>
          </div>

          {/* Col 2: Institutional Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#F2B544] pl-2.5">
              Quick Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "About Our School", href: "/about" },
                { label: "Vision, Mission & Values", href: "/about/vision-mission" },
                { label: "Chairman & Management", href: "/about/management" },
                { label: "Principal's Welcome", href: "/about/principal-message" },
                { label: "Faculty & Educators", href: "/about/faculty" },
                { label: "Campus Facilities", href: "/facilities" },
                { label: "Co-curricular Activities", href: "/activities" },
                { label: "School Photo Gallery", href: "/gallery" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F2B544] transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-500 group-hover:translate-x-0.5 group-hover:text-[#F2B544] transition-transform" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Academic & Admissions */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#F2B544] pl-2.5">
              Academics & Admissions
            </h4>
            <ul className="space-y-2 text-xs">
              {[
                { label: "Academic Curriculum Overview", href: "/academics" },
                { label: "Pre-Primary Foundation", href: "/academics/pre-primary" },
                { label: "Primary Education (Classes 1–5)", href: "/academics/primary" },
                { label: "Upper Primary (Classes 6–8)", href: "/academics/upper-primary" },
                { label: "Admission Procedure & Guidelines", href: "/admissions/procedure" },
                { label: "Eligibility & Required Documents", href: "/admissions/eligibility" },
                { label: "Official Fee Structure Information", href: "/admissions/fee-structure" },
                { label: "Notice Board & Announcements", href: "/notices" },
              ].map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    className="hover:text-[#F2B544] transition-colors flex items-center gap-1.5 group"
                  >
                    <ChevronRight className="w-3 h-3 text-slate-500 group-hover:translate-x-0.5 group-hover:text-[#F2B544] transition-transform" />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Campus Address & Contact */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#F2B544] pl-2.5">
              Campus Location
            </h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#F2B544] shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh – 231216
                </span>
              </div>

              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-[#16866B] shrink-0 mt-0.5" />
                <div>
                  <p>Monday – Saturday: 8:00 AM – 2:30 PM</p>
                  <p className="text-[11px] text-slate-400">Parent Visits: 10:00 AM – 1:00 PM</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#F2B544] shrink-0" />
                <span>+91 94158 XXXXX / Office Desk</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#F2B544] shrink-0" />
                <span className="truncate">contact@goldenfuturemadhupur.edu.in</span>
              </div>

              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-block px-3 py-1.5 rounded-lg bg-[#142D52] hover:bg-[#1e4175] text-[#F2B544] font-semibold text-xs border border-[#F2B544]/30 transition-colors"
                >
                  View Directions & Map →
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Compliance */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div>
            <p>
              © {new Date().getFullYear()} Golden Future Public School, Madhupur. All rights reserved.
            </p>
            <p className="text-[11px] text-slate-500 mt-0.5">
              UDISE: 09700319516 • Co-educational institution • Sonbhadra, Uttar Pradesh
            </p>
          </div>

          <div className="flex items-center gap-5 flex-wrap">
            <Link href="/privacy" className="hover:text-[#F2B544] transition-colors">
              Privacy Policy
            </Link>
            <span className="text-slate-700">•</span>
            <Link href="/terms" className="hover:text-[#F2B544] transition-colors">
              Terms of Use
            </Link>
            <span className="text-slate-700">•</span>
            <Link
              href="/admin/login"
              className="flex items-center gap-1 hover:text-[#F2B544] transition-colors"
            >
              <Lock className="w-3 h-3" />
              <span>Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

