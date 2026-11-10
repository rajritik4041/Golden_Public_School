import React from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
}

export default function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  theme = "light",
}: SectionHeaderProps) {
  const isCenter = align === "center";
  const isDark = theme === "dark";

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCenter ? "text-center mx-auto max-w-3xl" : "max-w-2xl"
      }`}
    >
      {badge && (
        <span
          className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold tracking-wider uppercase mb-3 ${
            isDark
              ? "bg-[#F2B544]/20 text-[#F2B544] border border-[#F2B544]/30"
              : "bg-[#142D52]/10 text-[#142D52] border border-[#142D52]/15"
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#F2B544]" />
          {badge}
        </span>
      )}
      <h2
        className={`text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight ${
          isDark ? "text-white" : "text-[#142D52]"
        }`}
      >
        {title}
      </h2>
      <div
        className={`w-16 h-1 bg-[#F2B544] rounded-full my-3.5 ${
          isCenter ? "mx-auto" : ""
        }`}
      />
      {subtitle && (
        <p
          className={`text-sm sm:text-base leading-relaxed ${
            isDark ? "text-slate-300" : "text-[#202B3C]/80"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

