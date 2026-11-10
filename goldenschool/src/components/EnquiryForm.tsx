"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

interface EnquiryFormProps {
  onSuccess?: () => void;
  className?: string;
  defaultClass?: string;
}

export default function EnquiryForm({
  onSuccess,
  className = "",
  defaultClass = "",
}: EnquiryFormProps) {
  const [formData, setFormData] = useState({
    parentName: "",
    studentName: "",
    targetClass: defaultClass || "Class 1",
    phone: "",
    email: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const classes = [
    "Pre-Primary / Nursery",
    "Class 1",
    "Class 2",
    "Class 3",
    "Class 4",
    "Class 5",
    "Class 6",
    "Class 7",
    "Class 8",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, message: "" });

    // Validate
    if (!formData.parentName.trim() || formData.parentName.length < 2) {
      setStatus({
        type: "error",
        message: "Please enter a valid Parent / Guardian Name",
      });
      return;
    }
    if (!formData.studentName.trim() || formData.studentName.length < 2) {
      setStatus({
        type: "error",
        message: "Please enter the Student's Full Name",
      });
      return;
    }
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length < 10) {
      setStatus({
        type: "error",
        message: "Please enter a valid 10-digit mobile number",
      });
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to submit enquiry");
      }

      setStatus({
        type: "success",
        message:
          "Thank you! Your enquiry has been received. Our admission coordinator will contact you shortly.",
      });

      setFormData({
        parentName: "",
        studentName: "",
        targetClass: "Class 1",
        phone: "",
        email: "",
        message: "",
      });

      if (onSuccess) {
        setTimeout(onSuccess, 2000);
      }
    } catch (err: unknown) {
      const error = err as Error;
      setStatus({
        type: "error",
        message: error.message || "An error occurred while submitting your enquiry.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`space-y-4 bg-white p-6 sm:p-8 rounded-2xl shadow-lg border border-slate-100 ${className}`}
    >
      <div className="border-b border-slate-100 pb-4 mb-4">
        <h3 className="text-xl font-bold text-[#142D52]">Online Admission Enquiry</h3>
        <p className="text-xs text-[#202B3C]/70 mt-1">
          Academic Session 2026-2027 • Please fill in the details below.
        </p>
      </div>

      {status.type === "success" && (
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 flex items-start gap-3 text-sm animate-fadeIn">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-emerald-900">Enquiry Submitted</p>
            <p className="text-xs mt-0.5">{status.message}</p>
          </div>
        </div>
      )}

      {status.type === "error" && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 flex items-start gap-3 text-sm animate-fadeIn">
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-red-900">Submission Error</p>
            <p className="text-xs mt-0.5">{status.message}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#142D52] mb-1.5">
            Parent / Guardian Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Ramesh Kumar"
            value={formData.parentName}
            onChange={(e) =>
              setFormData({ ...formData, parentName: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#142D52] mb-1.5">
            Student Full Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Aarav Kumar"
            value={formData.studentName}
            onChange={(e) =>
              setFormData({ ...formData, studentName: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold text-[#142D52] mb-1.5">
            Class Seeking Admission <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.targetClass}
            onChange={(e) =>
              setFormData({ ...formData, targetClass: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all"
          >
            {classes.map((cls) => (
              <option key={cls} value={cls}>
                {cls}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#142D52] mb-1.5">
            Contact Number <span className="text-red-500">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="10-digit mobile number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
            className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#142D52] mb-1.5">
          Email Address <span className="text-slate-400 font-normal">(Optional)</span>
        </label>
        <input
          type="email"
          placeholder="e.g. parent@example.com"
          value={formData.email}
          onChange={(e) =>
            setFormData({ ...formData, email: e.target.value })
          }
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-[#142D52] mb-1.5">
          Specific Enquiry or Questions
        </label>
        <textarea
          rows={3}
          placeholder="Enter any questions regarding admission procedure, transport, or fee schedule..."
          value={formData.message}
          onChange={(e) =>
            setFormData({ ...formData, message: e.target.value })
          }
          className="w-full px-3.5 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#142D52] focus:border-transparent transition-all resize-none"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-[#142D52] hover:bg-[#0c1c33] transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg disabled:opacity-70 cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting Enquiry...</span>
          </>
        ) : (
          <>
            <Send className="w-4 h-4 text-[#F2B544]" />
            <span>Submit Admission Enquiry</span>
          </>
        )}
      </button>

      <p className="text-[11px] text-slate-500 text-center mt-2">
        🔒 Your personal details are confidential and never shared publicly.
      </p>
    </form>
  );
}

