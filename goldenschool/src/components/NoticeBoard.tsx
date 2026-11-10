"use client";

import { useState } from "react";
import Link from "next/link";
import { Bell, Calendar, Download, ChevronRight, FileText, Sparkles } from "lucide-react";
import { Notice } from "@/lib/storage";

interface NoticeBoardProps {
  notices: Notice[];
  limit?: number;
  showAllLink?: boolean;
}

export default function NoticeBoard({
  notices,
  limit,
  showAllLink = true,
}: NoticeBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Admissions",
    "Academic",
    "Events",
    "General",
  ];

  const filtered = notices.filter((n) => {
    if (!n.published) return false;
    if (selectedCategory === "All") return true;
    return n.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  const displayList = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="w-full">
      {/* Category filter tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? "bg-[#142D52] text-white shadow-sm"
                : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notice List */}
      <div className="space-y-4">
        {displayList.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-2xl border border-slate-100 p-6">
            <Bell className="w-8 h-8 text-slate-300 mx-auto mb-2" />
            <p className="text-sm font-medium text-slate-500">
              No notices published in this category yet.
            </p>
          </div>
        ) : (
          displayList.map((notice) => (
            <div
              key={notice.id}
              className={`p-5 rounded-xl transition-all duration-200 bg-white border ${
                notice.isImportant
                  ? "border-amber-300 shadow-sm ring-1 ring-amber-100"
                  : "border-slate-100 hover:border-slate-200 hover:shadow-md"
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
                      month: "short",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <h3 className="text-base font-bold text-[#142D52] mb-1.5 hover:text-[#F2B544] transition-colors">
                {notice.title}
              </h3>

              <p className="text-xs sm:text-sm text-[#202B3C]/75 leading-relaxed mb-4">
                {notice.description}
              </p>

              <div className="flex items-center justify-between pt-3 border-t border-slate-50">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#16866B]">
                  <FileText className="w-3.5 h-3.5" />
                  Official Circular
                </span>

                <button
                  onClick={() => {
                    alert(`Downloading official circular: "${notice.title}"`);
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#142D52] hover:text-[#F2B544] bg-slate-50 hover:bg-slate-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Notice</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showAllLink && (
        <div className="mt-6 text-center">
          <Link
            href="/notices"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#142D52] hover:text-[#F2B544] group transition-colors"
          >
            <span>View All Notices & Circulars</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      )}
    </div>
  );
}

