"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  ChevronDown,
  GraduationCap,
  Sparkles,
  Lock,
  ArrowRight,
} from "lucide-react";
import { NAV_LINKS, SCHOOL_INFO } from "@/lib/school-data";
import EnquiryModal from "./EnquiryModal";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<string | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#0c1c33] text-slate-200 text-xs py-2 px-4 border-b border-white/10 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#F2B544]" />
              <span>Madhupur, Robertsganj, Sonbhadra (UP) - 231216</span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#16866B]" />
              <span>Office Hours: 8:00 AM – 2:30 PM</span>
            </div>
            <div className="flex items-center gap-1 text-[#F2B544] font-medium">
              <Sparkles className="w-3 h-3" />
              <span>UDISE: 09700319516</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsEnquiryOpen(true)}
              className="px-3 py-1 bg-[#F2B544] text-[#142D52] font-semibold rounded-md hover:bg-[#d49826] transition-colors cursor-pointer text-xs"
            >
              Admission Enquiry 2026-27
            </button>
            <Link
              href="/admin/login"
              className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
              title="Admin Portal"
            >
              <Lock className="w-3 h-3" />
              <span>Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 bg-white ${
          isScrolled
            ? "shadow-md py-2.5"
            : "border-b border-slate-100 py-3.5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* School Brand / Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-[#142D52] flex items-center justify-center text-[#F2B544] shadow-md group-hover:scale-105 transition-transform shrink-0 border-2 border-[#F2B544]">
                <GraduationCap className="w-6 h-6 sm:w-7 sm:h-7" />
              </div>
              <div>
                <div className="text-base sm:text-lg md:text-xl font-extrabold tracking-tight text-[#142D52] uppercase group-hover:text-[#1e4175] transition-colors leading-tight">
                  Golden Future
                  <span className="text-[#F2B544] block sm:inline sm:ml-1 text-sm sm:text-base font-bold">
                    Public School
                  </span>
                </div>
                <div className="text-[10px] sm:text-[11px] text-[#202B3C]/70 font-medium tracking-wide flex items-center gap-1.5 flex-wrap">
                  <span>Madhupur, Sonbhadra</span>
                  <span className="text-slate-300">•</span>
                  <span className="text-[#16866B] font-semibold">Estd. 2015</span>
                </div>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((item) => {
                const hasDropdown = item.dropdown && item.dropdown.length > 0;
                const isActive =
                  pathname === item.href ||
                  (hasDropdown && item.dropdown?.some((d) => pathname === d.href));

                if (hasDropdown) {
                  return (
                    <div
                      key={item.name}
                      className="relative"
                      onMouseEnter={() => setActiveDropdown(item.name)}
                      onMouseLeave={() => setActiveDropdown(null)}
                    >
                      <button
                        className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all cursor-pointer ${
                          isActive
                            ? "text-[#142D52] bg-[#142D52]/5"
                            : "text-[#202B3C] hover:text-[#142D52] hover:bg-slate-50"
                        }`}
                      >
                        <span>{item.name}</span>
                        <ChevronDown className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#142D52] transition-transform" />
                      </button>

                      {/* Dropdown Menu */}
                      {activeDropdown === item.name && (
                        <div className="absolute top-full left-0 mt-1 w-64 bg-white rounded-xl shadow-xl border border-slate-100 py-2 animate-fadeIn z-50">
                          {item.dropdown?.map((sub) => {
                            const isSubActive = pathname === sub.href;
                            return (
                              <Link
                                key={sub.name}
                                href={sub.href}
                                className={`block px-4 py-2.5 text-xs transition-colors ${
                                  isSubActive
                                    ? "bg-[#142D52]/10 text-[#142D52] font-bold"
                                    : "text-[#202B3C] hover:bg-slate-50 hover:text-[#142D52]"
                                }`}
                              >
                                <div className="font-semibold">{sub.name}</div>
                                {sub.desc && (
                                  <div className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
                                    {sub.desc}
                                  </div>
                                )}
                              </Link>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
                      isActive
                        ? "text-[#142D52] bg-[#142D52]/5 font-bold"
                        : "text-[#202B3C] hover:text-[#142D52] hover:bg-slate-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop CTA Button */}
            <div className="hidden lg:flex items-center gap-3">
              <button
                onClick={() => setIsEnquiryOpen(true)}
                className="px-4 py-2 text-xs font-bold rounded-lg text-[#142D52] bg-[#F2B544] hover:bg-[#d49826] transition-all shadow-sm hover:shadow flex items-center gap-1.5 cursor-pointer"
              >
                <span>Enrol Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Mobile Hamburger Toggle */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                onClick={() => setIsEnquiryOpen(true)}
                className="px-3 py-1.5 text-xs font-bold rounded-lg text-[#142D52] bg-[#F2B544] hover:bg-[#d49826] cursor-pointer"
              >
                Enquiry
              </button>
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-[#142D52] hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Slideout Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden fixed inset-x-0 top-[65px] bottom-0 bg-white z-50 overflow-y-auto border-t border-slate-100 p-4 shadow-2xl flex flex-col justify-between">
            <div className="space-y-1">
              {NAV_LINKS.map((item) => {
                const hasDropdown = item.dropdown && item.dropdown.length > 0;
                const isExpanded = mobileDropdown === item.name;

                if (hasDropdown) {
                  return (
                    <div key={item.name} className="border-b border-slate-100 pb-1">
                      <button
                        onClick={() =>
                          setMobileDropdown(isExpanded ? null : item.name)
                        }
                        className="w-full py-3 px-3 flex items-center justify-between text-sm font-semibold text-[#142D52] hover:bg-slate-50 rounded-lg"
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${
                            isExpanded ? "rotate-180 text-[#F2B544]" : ""
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pl-4 pr-2 py-1 space-y-1 bg-slate-50/50 rounded-lg my-1">
                          {item.dropdown?.map((sub) => (
                            <Link
                              key={sub.name}
                              href={sub.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="block py-2 px-3 text-xs font-medium text-[#202B3C] hover:text-[#142D52] hover:bg-white rounded-md"
                            >
                              {sub.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="block py-3 px-3 text-sm font-semibold text-[#142D52] hover:bg-slate-50 rounded-lg border-b border-slate-100"
                  >
                    {item.name}
                  </Link>
                );
              })}
            </div>

            <div className="pt-6 border-t border-slate-200 mt-6 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsEnquiryOpen(true);
                }}
                className="w-full py-3 text-center text-sm font-bold text-[#142D52] bg-[#F2B544] rounded-xl shadow-md cursor-pointer"
              >
                Online Admission Enquiry
              </button>

              <div className="text-xs text-slate-500 text-center space-y-1">
                <p>Madhupur, Bat Bantara, Robertsganj, Sonbhadra</p>
                <p className="font-semibold text-[#142D52]">UDISE: 09700319516</p>
              </div>

              <div className="text-center pt-2">
                <Link
                  href="/admin/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-xs font-medium text-slate-400 hover:text-[#142D52] inline-flex items-center gap-1"
                >
                  <Lock className="w-3 h-3" />
                  <span>Admin Login</span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Global Admission Enquiry Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
      />
    </>
  );
}

