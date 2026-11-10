"use client";

import { useState, useEffect } from "react";
import {
  Bell,
  Search,
  Calendar,
  Download,
  FileText,
  Sparkles,
  Filter,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import SectionHeader from "@/components/SectionHeader";
import { Notice } from "@/lib/storage";

export default function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const categories = ["All", "Admissions", "Academic", "Events", "General"];

  useEffect(() => {
    fetch("/api/notices?all=false")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setNotices(data);
      })
      .catch((err) => console.error("Error loading notices:", err))
      .finally(() => setLoading(false));
  }, []);

  const filteredNotices = notices.filter((n) => {
    if (!n.published) return false;
    const matchesCategory =
      selectedCategory === "All" ||
      n.category.toLowerCase() === selectedCategory.toLowerCase();
    const matchesSearch =
      n.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      n.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col min-h-screen bg-[#FAFAF7]">
      <Navbar />

      <Breadcrumb
        items={[{ label: "Notices" }]}
        title="Official School Notices & Circulars"
      />

      <main className="flex-1 py-12 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <SectionHeader
            badge="Official Communications"
            title="Notice Board & Circulars Archive"
            subtitle="View official administrative announcements, exam schedules, holiday notifications, and academic notices."
          />

          {/* Search & Category Filter Controls */}
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4">
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search notices by keyword, event or topic..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all"
              />
            </div>

            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-xs font-bold text-slate-400 flex items-center gap-1 shrink-0 mr-1">
                <Filter className="w-3.5 h-3.5" />
                Filter:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#142D52] text-white shadow-sm"
                      : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Notices List */}
          {loading ? (
            <div className="text-center py-16 text-slate-400">
              <p className="text-sm font-medium">Loading official circulars...</p>
            </div>
          ) : filteredNotices.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 p-8">
              <Bell className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-base font-bold text-[#142D52]">No circulars found</p>
              <p className="text-xs text-slate-500 mt-1">
                Try clearing your search query or choosing another category.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredNotices.map((notice) => (
                <div
                  key={notice.id}
                  className={`bg-white rounded-2xl p-6 border transition-all duration-200 shadow-sm hover:shadow-md ${
                    notice.isImportant
                      ? "border-amber-300 ring-1 ring-amber-100"
                      : "border-slate-100"
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      {notice.isImportant && (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-800 uppercase tracking-wide">
                          <Sparkles className="w-3 h-3 text-amber-600" />
                          Important
                        </span>
                      )}
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#142D52]/10 text-[#142D52]">
                        {notice.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-1.5 text-xs text-slate-400">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>
                        {new Date(notice.date).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-[#142D52] mb-2">
                    {notice.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#202B3C]/80 leading-relaxed mb-4">
                    {notice.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16866B]">
                      <FileText className="w-3.5 h-3.5" />
                      Administrative Notice
                    </span>

                    <button
                      onClick={() => {
                        alert(`Downloading official circular: "${notice.title}"`);
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#142D52] hover:text-[#F2B544] bg-slate-50 hover:bg-slate-100 px-3.5 py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

