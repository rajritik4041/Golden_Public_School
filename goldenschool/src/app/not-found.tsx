import Link from "next/link";
import { GraduationCap, Home, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#FAFAF7] flex flex-col items-center justify-center p-6 text-center">
      <div className="w-16 h-16 rounded-2xl bg-[#142D52] text-[#F2B544] flex items-center justify-center mx-auto mb-6 shadow-xl border-2 border-[#F2B544]">
        <GraduationCap className="w-9 h-9" />
      </div>

      <span className="text-xs font-bold text-[#16866B] uppercase tracking-wider bg-[#16866B]/10 px-3 py-1 rounded-full mb-3">
        Page Not Found • Error 404
      </span>

      <h1 className="text-3xl sm:text-4xl font-extrabold text-[#142D52] mb-3">
        Looking for a Page That Doesn&apos;t Exist
      </h1>

      <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-8 leading-relaxed">
        The requested URL may have moved or is temporarily unavailable. Please return to the Golden Future
        Public School homepage or browse our academic sections.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-3">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-[#142D52] text-white hover:bg-[#0c1c33] transition-colors flex items-center gap-2 shadow-md"
        >
          <Home className="w-4 h-4 text-[#F2B544]" />
          <span>Return to Homepage</span>
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 rounded-xl font-bold text-xs sm:text-sm bg-white text-[#142D52] border border-slate-200 hover:border-[#142D52] transition-colors"
        >
          <span>Contact Campus Office</span>
        </Link>
      </div>

      <p className="text-[11px] text-slate-400 mt-12">
        Golden Future Public School • Madhupur, Robertsganj, Sonbhadra (UP) • UDISE: 09700319516
      </p>
    </div>
  );
}

