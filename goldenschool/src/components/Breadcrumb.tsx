import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  title?: string;
}

export default function Breadcrumb({ items, title }: BreadcrumbProps) {
  return (
    <div className="bg-[#142D52] text-white py-10 md:py-14 relative overflow-hidden border-b-4 border-[#F2B544]">
      {/* Decorative background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#F2B544_1px,transparent_1px)] [background-size:16px_16px]" />
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#F2B544]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-300 mb-3 flex-wrap">
          <Link
            href="/"
            className="flex items-center gap-1.5 hover:text-[#F2B544] transition-colors"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <div key={idx} className="flex items-center gap-2">
                <ChevronRight className="w-3 h-3 text-slate-400" />
                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-[#F2B544] transition-colors"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span className="text-[#F2B544] font-medium">{item.label}</span>
                )}
              </div>
            );
          })}
        </nav>

        {title && (
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white">
            {title}
          </h1>
        )}
      </div>
    </div>
  );
}

