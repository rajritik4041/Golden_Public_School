"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Bell,
  Image as ImageIcon,
  Users,
  Settings,
  Mail,
  Calendar,
  LogOut,
  Plus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Loader2,
  GraduationCap,
  Sparkles,
  ExternalLink,
  ShieldCheck,
  Eye,
  RefreshCw,
} from "lucide-react";
import { Notice, GalleryItem, EnquiryItem, EventItem, FacultyMember, SchoolSettings } from "@/lib/storage";

export default function AdminDashboardPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<
    "overview" | "notices" | "gallery" | "enquiries" | "events" | "faculty" | "settings"
  >("overview");

  const [loading, setLoading] = useState(true);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [settings, setSettings] = useState<SchoolSettings | null>(null);

  // Notice form state
  const [newNotice, setNewNotice] = useState({
    title: "",
    category: "General",
    date: new Date().toISOString().split("T")[0],
    description: "",
    isImportant: false,
  });

  // Gallery form state
  const [newGallery, setNewGallery] = useState({
    title: "",
    category: "School Campus",
    imageUrl: "",
    caption: "",
  });

  // Event form state
  const [newEvent, setNewEvent] = useState({
    title: "",
    date: new Date().toISOString().split("T")[0],
    time: "09:00 AM",
    venue: "School Campus Ground",
    category: "Academic",
    description: "",
    imageUrl: "",
  });

  // Faculty form state
  const [newFaculty, setNewFaculty] = useState({
    name: "",
    designation: "",
    subject: "",
    experience: "5+ Years",
    imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
    bio: "",
  });

  const [actionMessage, setActionMessage] = useState<{
    type: "success" | "error" | null;
    text: string;
  }>({ type: null, text: "" });

  const showFeedback = (text: string, type: "success" | "error" = "success") => {
    setActionMessage({ type, text });
    setTimeout(() => setActionMessage({ type: null, text: "" }), 3000);
  };

  // Check auth and load all data
  const loadData = async () => {
    try {
      const authRes = await fetch("/api/auth/me");
      const authData = await authRes.json();
      if (!authData.authenticated) {
        router.push("/admin/login");
        return;
      }

      // Fetch all administrative collections
      const [nRes, gRes, eRes, evRes, fRes, sRes] = await Promise.all([
        fetch("/api/notices?all=true"),
        fetch("/api/gallery?all=true"),
        fetch("/api/enquiries"),
        fetch("/api/events"),
        fetch("/api/faculty"),
        fetch("/api/settings"),
      ]);

      if (nRes.ok) setNotices(await nRes.json());
      if (gRes.ok) setGallery(await gRes.json());
      if (eRes.ok) setEnquiries(await eRes.json());
      if (evRes.ok) setEvents(await evRes.json());
      if (fRes.ok) setFaculty(await fRes.json());
      if (sRes.ok) setSettings(await sRes.json());
    } catch (err) {
      console.error("Dashboard data load error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
  };

  // Notice Handlers
  const handleAddNotice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newNotice),
      });
      if (!res.ok) throw new Error("Failed to add notice");
      const created = await res.json();
      setNotices([created, ...notices]);
      setNewNotice({
        title: "",
        category: "General",
        date: new Date().toISOString().split("T")[0],
        description: "",
        isImportant: false,
      });
      showFeedback("Notice published successfully");
    } catch {
      showFeedback("Error creating notice", "error");
    }
  };

  const handleDeleteNotice = async (id: string) => {
    if (!confirm("Are you sure you want to delete this notice?")) return;
    try {
      const res = await fetch(`/api/notices?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setNotices(notices.filter((n) => n.id !== id));
        showFeedback("Notice removed");
      }
    } catch {
      showFeedback("Error deleting notice", "error");
    }
  };

  // Gallery Handlers
  const handleAddGallery = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/gallery", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newGallery),
      });
      if (!res.ok) throw new Error("Failed to add photo");
      const created = await res.json();
      setGallery([created, ...gallery]);
      setNewGallery({
        title: "",
        category: "School Campus",
        imageUrl: "",
        caption: "",
      });
      showFeedback("Photo added to gallery");
    } catch {
      showFeedback("Error adding photo", "error");
    }
  };

  const handleDeleteGallery = async (id: string) => {
    if (!confirm("Delete this photograph from gallery?")) return;
    try {
      const res = await fetch(`/api/gallery?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setGallery(gallery.filter((g) => g.id !== id));
        showFeedback("Photo removed");
      }
    } catch {
      showFeedback("Error deleting photo", "error");
    }
  };

  // Enquiry Handlers
  const handleUpdateEnquiryStatus = async (id: string, status: EnquiryItem["status"]) => {
    try {
      const res = await fetch("/api/enquiries", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (res.ok) {
        setEnquiries(
          enquiries.map((e) => (e.id === id ? { ...e, status } : e))
        );
        showFeedback(`Enquiry marked as ${status}`);
      }
    } catch {
      showFeedback("Error updating status", "error");
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!confirm("Delete this parent enquiry record?")) return;
    try {
      const res = await fetch(`/api/enquiries?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setEnquiries(enquiries.filter((e) => e.id !== id));
        showFeedback("Enquiry deleted");
      }
    } catch {
      showFeedback("Error deleting enquiry", "error");
    }
  };

  // Event Handlers
  const handleAddEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newEvent),
      });
      if (res.ok) {
        const created = await res.json();
        setEvents([created, ...events]);
        setNewEvent({
          title: "",
          date: new Date().toISOString().split("T")[0],
          time: "09:00 AM",
          venue: "School Campus Ground",
          category: "Academic",
          description: "",
          imageUrl: "",
        });
        showFeedback("Event added successfully");
      }
    } catch {
      showFeedback("Error creating event", "error");
    }
  };

  const handleDeleteEvent = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    try {
      const res = await fetch(`/api/events?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setEvents(events.filter((e) => e.id !== id));
        showFeedback("Event removed");
      }
    } catch {
      showFeedback("Error deleting event", "error");
    }
  };

  // Faculty Handlers
  const handleAddFaculty = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/faculty", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newFaculty),
      });
      if (res.ok) {
        const created = await res.json();
        setFaculty([...faculty, created]);
        setNewFaculty({
          name: "",
          designation: "",
          subject: "",
          experience: "5+ Years",
          imageUrl: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=600&q=80",
          bio: "",
        });
        showFeedback("Faculty profile added");
      }
    } catch {
      showFeedback("Error adding faculty", "error");
    }
  };

  const handleDeleteFaculty = async (id: string) => {
    if (!confirm("Delete this faculty record?")) return;
    try {
      const res = await fetch(`/api/faculty?id=${id}`, { method: "DELETE" });
      if (res.ok) {
        setFaculty(faculty.filter((f) => f.id !== id));
        showFeedback("Faculty record deleted");
      }
    } catch {
      showFeedback("Error deleting faculty", "error");
    }
  };

  // Settings Handlers
  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    try {
      const res = await fetch("/api/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      if (res.ok) {
        showFeedback("Website settings and statistics updated successfully");
      }
    } catch {
      showFeedback("Error updating settings", "error");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FAFAF7] flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#142D52] mx-auto" />
          <p className="text-xs font-semibold text-slate-500">
            Loading Administrator Panel...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Top Admin Navigation Header */}
      <header className="bg-[#142D52] text-white px-6 py-3.5 border-b-2 border-[#F2B544] sticky top-0 z-30 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#F2B544] text-[#142D52] flex items-center justify-center font-bold">
              <GraduationCap className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm font-extrabold uppercase tracking-tight">
                Golden Future Public School
              </div>
              <div className="text-[10px] text-slate-300">
                School Administration Dashboard • Madhupur, Sonbhadra
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              target="_blank"
              className="text-xs text-slate-300 hover:text-[#F2B544] flex items-center gap-1 transition-colors"
            >
              <span>View Live Website</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white/10 hover:bg-white/20 text-white flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Action Toast Feedback */}
      {actionMessage.text && (
        <div
          className={`fixed bottom-6 right-6 z-50 p-4 rounded-xl shadow-2xl flex items-center gap-3 text-xs font-bold transition-all animate-bounce ${
            actionMessage.type === "error"
              ? "bg-red-600 text-white"
              : "bg-[#16866B] text-white"
          }`}
        >
          {actionMessage.type === "error" ? (
            <AlertCircle className="w-4 h-4 shrink-0" />
          ) : (
            <CheckCircle2 className="w-4 h-4 shrink-0" />
          )}
          <span>{actionMessage.text}</span>
        </div>
      )}

      {/* Dashboard Body with Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: "overview", label: "Dashboard Overview", icon: ShieldCheck, count: null },
            { id: "enquiries", label: "Admission Enquiries", icon: Mail, count: enquiries.filter((e) => e.status === "New").length },
            { id: "notices", label: "Manage Notices", icon: Bell, count: notices.length },
            { id: "gallery", label: "Manage Gallery", icon: ImageIcon, count: gallery.length },
            { id: "events", label: "School Events", icon: Calendar, count: events.length },
            { id: "faculty", label: "Manage Faculty", icon: Users, count: faculty.length },
            { id: "settings", label: "School Info & Stats", icon: Settings, count: null },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as typeof activeTab)}
                className={`w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-between transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#142D52] text-white shadow-md"
                    : "bg-white text-slate-700 hover:bg-slate-100 border border-slate-100"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </div>
                {item.count !== null && item.count > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive
                        ? "bg-[#F2B544] text-[#142D52]"
                        : "bg-slate-200 text-slate-700"
                    }`}
                  >
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Main Content Area */}
        <div className="lg:col-span-9 bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm">
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#142D52]">
                  Welcome, Administrator
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Golden Future Public School Management Portal • Live Status
                </p>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200/80">
                  <div className="text-xs font-bold text-amber-900 mb-1">
                    Pending Enquiries
                  </div>
                  <div className="text-3xl font-extrabold text-amber-950">
                    {enquiries.filter((e) => e.status === "New").length}
                  </div>
                  <p className="text-[11px] text-amber-800/80 mt-1">
                    Total {enquiries.length} submitted
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/80">
                  <div className="text-xs font-bold text-[#142D52] mb-1">
                    Active Circulars
                  </div>
                  <div className="text-3xl font-extrabold text-[#142D52]">
                    {notices.length}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Published on notice board
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                  <div className="text-xs font-bold text-emerald-900 mb-1">
                    Gallery Photos
                  </div>
                  <div className="text-3xl font-extrabold text-emerald-950">
                    {gallery.length}
                  </div>
                  <p className="text-[11px] text-emerald-800/80 mt-1">
                    High resolution images
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-bold text-slate-700 mb-1">
                    Faculty Profiles
                  </div>
                  <div className="text-3xl font-extrabold text-slate-900">
                    {faculty.length}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1">
                    Active educators listed
                  </p>
                </div>
              </div>

              {/* Recent Enquiries Preview */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-[#142D52]">
                    Recent Admission Enquiries
                  </h4>
                  <button
                    onClick={() => setActiveTab("enquiries")}
                    className="text-xs font-bold text-[#16866B] hover:underline"
                  >
                    View All Enquiries →
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600 border-b border-slate-200">
                        <th className="py-2.5 px-3">Parent Name</th>
                        <th className="py-2.5 px-3">Student</th>
                        <th className="py-2.5 px-3">Class</th>
                        <th className="py-2.5 px-3">Contact</th>
                        <th className="py-2.5 px-3">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {enquiries.slice(0, 5).map((enq) => (
                        <tr key={enq.id} className="hover:bg-slate-50">
                          <td className="py-2.5 px-3 font-semibold text-[#142D52]">{enq.parentName}</td>
                          <td className="py-2.5 px-3">{enq.studentName}</td>
                          <td className="py-2.5 px-3 font-medium">{enq.targetClass}</td>
                          <td className="py-2.5 px-3">{enq.phone}</td>
                          <td className="py-2.5 px-3">
                            <span
                              className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                enq.status === "New"
                                  ? "bg-amber-100 text-amber-800"
                                  : enq.status === "Contacted"
                                  ? "bg-blue-100 text-blue-800"
                                  : "bg-emerald-100 text-emerald-800"
                              }`}
                            >
                              {enq.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ENQUIRIES */}
          {activeTab === "enquiries" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-[#142D52]">
                    Online Admission Enquiries
                  </h3>
                  <p className="text-xs text-slate-500">
                    Confidential parent enquiries submitted via website
                  </p>
                </div>
                <button
                  onClick={loadData}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors"
                  title="Refresh Enquiries"
                >
                  <RefreshCw className="w-4 h-4" />
                </button>
              </div>

              {enquiries.length === 0 ? (
                <div className="text-center py-16 text-slate-400">
                  No admission enquiries submitted yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {enquiries.map((enq) => (
                    <div
                      key={enq.id}
                      className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <span className="text-xs text-slate-400">
                            {new Date(enq.createdAt).toLocaleString("en-IN")}
                          </span>
                          <h4 className="text-base font-bold text-[#142D52]">
                            {enq.parentName}{" "}
                            <span className="text-xs font-normal text-slate-500">
                              (Ward: <strong>{enq.studentName}</strong>)
                            </span>
                          </h4>
                        </div>

                        <div className="flex items-center gap-2">
                          <select
                            value={enq.status}
                            onChange={(e) =>
                              handleUpdateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryItem["status"]
                              )
                            }
                            className="text-xs font-bold px-3 py-1.5 rounded-lg border border-slate-200 bg-white"
                          >
                            <option value="New">Status: New</option>
                            <option value="Contacted">Status: Contacted</option>
                            <option value="Enrolled">Status: Enrolled</option>
                            <option value="Archived">Status: Archived</option>
                          </select>

                          <button
                            onClick={() => handleDeleteEnquiry(enq.id)}
                            className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                            title="Delete Enquiry"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-slate-600 pt-1">
                        <div>
                          <span className="text-slate-400">Target Grade:</span>{" "}
                          <strong className="text-[#142D52]">{enq.targetClass}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400">Mobile Phone:</span>{" "}
                          <strong className="text-[#142D52]">{enq.phone}</strong>
                        </div>
                        <div>
                          <span className="text-slate-400">Email:</span>{" "}
                          <span>{enq.email || "Not Provided"}</span>
                        </div>
                      </div>

                      {enq.message && (
                        <div className="p-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-700">
                          <span className="font-semibold text-[#142D52]">Parent Note:</span>{" "}
                          {enq.message}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: NOTICES */}
          {activeTab === "notices" && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#142D52]">
                  Manage Notices & Circulars
                </h3>
                <p className="text-xs text-slate-500">
                  Add, publish, and manage official notices displayed on the website
                </p>
              </div>

              {/* Add Notice Form */}
              <form onSubmit={handleAddNotice} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-[#142D52] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#F2B544]" />
                  Publish New Circular
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Circular Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Schedule for Annual Examinations 2026"
                      value={newNotice.title}
                      onChange={(e) =>
                        setNewNotice({ ...newNotice, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Category
                    </label>
                    <select
                      value={newNotice.category}
                      onChange={(e) =>
                        setNewNotice({ ...newNotice, category: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    >
                      <option value="Admissions">Admissions</option>
                      <option value="Academic">Academic</option>
                      <option value="Events">Events</option>
                      <option value="General">General</option>
                      <option value="Holidays">Holidays</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Published Date
                    </label>
                    <input
                      type="date"
                      value={newNotice.date}
                      onChange={(e) =>
                        setNewNotice({ ...newNotice, date: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-6">
                    <input
                      type="checkbox"
                      id="isImportant"
                      checked={newNotice.isImportant}
                      onChange={(e) =>
                        setNewNotice({ ...newNotice, isImportant: e.target.checked })
                      }
                      className="rounded text-[#142D52]"
                    />
                    <label htmlFor="isImportant" className="text-xs font-semibold text-[#142D52]">
                      Highlight as Important Circular
                    </label>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Notice Description
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Enter full notice text..."
                    value={newNotice.description}
                    onChange={(e) =>
                      setNewNotice({ ...newNotice, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#142D52] text-white hover:bg-[#0c1c33] transition-colors cursor-pointer"
                >
                  Publish Notice
                </button>
              </form>

              {/* Existing Notices Table */}
              <div className="space-y-3">
                <h4 className="text-sm font-bold text-[#142D52]">
                  Published Circulars ({notices.length})
                </h4>

                <div className="space-y-3">
                  {notices.map((n) => (
                    <div
                      key={n.id}
                      className="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {n.isImportant && (
                            <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                              Important
                            </span>
                          )}
                          <span className="text-[10px] font-semibold text-[#142D52] bg-[#142D52]/10 px-2 py-0.5 rounded">
                            {n.category}
                          </span>
                          <span className="text-xs text-slate-400">{n.date}</span>
                        </div>
                        <h5 className="font-bold text-sm text-[#142D52]">{n.title}</h5>
                        <p className="text-xs text-slate-600 line-clamp-2">{n.description}</p>
                      </div>

                      <button
                        onClick={() => handleDeleteNotice(n.id)}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: GALLERY */}
          {activeTab === "gallery" && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#142D52]">
                  Manage Photo Gallery
                </h3>
                <p className="text-xs text-slate-500">
                  Add and remove high-resolution photographs displayed in the school gallery
                </p>
              </div>

              {/* Add Photo Form */}
              <form onSubmit={handleAddGallery} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-[#142D52] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#F2B544]" />
                  Add Photo to Gallery
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Photo Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Science Exhibition 2026"
                      value={newGallery.title}
                      onChange={(e) =>
                        setNewGallery({ ...newGallery, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Category
                    </label>
                    <select
                      value={newGallery.category}
                      onChange={(e) =>
                        setNewGallery({ ...newGallery, category: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    >
                      <option value="School Campus">School Campus</option>
                      <option value="Classroom Activities">Classroom Activities</option>
                      <option value="Sports">Sports</option>
                      <option value="Cultural Events">Cultural Events</option>
                      <option value="Celebrations">Celebrations</option>
                      <option value="Student Activities">Student Activities</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Image URL (Direct high-quality photo URL)
                  </label>
                  <input
                    type="url"
                    required
                    placeholder="https://images.unsplash.com/photo-..."
                    value={newGallery.imageUrl}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, imageUrl: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Short Caption (Optional)
                  </label>
                  <input
                    type="text"
                    placeholder="Description of the event or activity"
                    value={newGallery.caption}
                    onChange={(e) =>
                      setNewGallery({ ...newGallery, caption: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#142D52] text-white hover:bg-[#0c1c33] transition-colors cursor-pointer"
                >
                  Upload Photo
                </button>
              </form>

              {/* Gallery Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {gallery.map((item) => (
                  <div
                    key={item.id}
                    className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-100 border border-slate-200"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-3 text-white">
                      <button
                        onClick={() => handleDeleteGallery(item.id)}
                        className="self-end p-1.5 rounded-md bg-red-600 hover:bg-red-700 text-white transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#F2B544]">
                          {item.category}
                        </span>
                        <p className="text-xs font-bold truncate">{item.title}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: EVENTS */}
          {activeTab === "events" && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#142D52]">
                  Manage School Events
                </h3>
                <p className="text-xs text-slate-500">
                  Schedule upcoming celebrations, sports days, and academic exhibitions
                </p>
              </div>

              {/* Add Event Form */}
              <form onSubmit={handleAddEvent} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-[#142D52] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#F2B544]" />
                  Schedule New Event
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Event Title
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Annual Sports Championship"
                      value={newEvent.title}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, title: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Date
                    </label>
                    <input
                      type="date"
                      required
                      value={newEvent.date}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, date: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Time
                    </label>
                    <input
                      type="text"
                      placeholder="09:00 AM - 01:00 PM"
                      value={newEvent.time}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, time: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Venue
                    </label>
                    <input
                      type="text"
                      placeholder="Main Sports Ground"
                      value={newEvent.venue}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, venue: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Category
                    </label>
                    <select
                      value={newEvent.category}
                      onChange={(e) =>
                        setNewEvent({ ...newEvent, category: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    >
                      <option value="Academic">Academic</option>
                      <option value="Sports">Sports</option>
                      <option value="Cultural">Cultural</option>
                      <option value="National">National</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Event Description
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Event details..."
                    value={newEvent.description}
                    onChange={(e) =>
                      setNewEvent({ ...newEvent, description: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#142D52] text-white hover:bg-[#0c1c33] transition-colors cursor-pointer"
                >
                  Save Event
                </button>
              </form>

              {/* Events List */}
              <div className="space-y-3">
                {events.map((ev) => (
                  <div
                    key={ev.id}
                    className="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold uppercase text-[#16866B] bg-[#16866B]/10 px-2 py-0.5 rounded">
                        {ev.category}
                      </span>
                      <h5 className="font-bold text-sm text-[#142D52] mt-1">{ev.title}</h5>
                      <p className="text-xs text-slate-500">
                        {ev.date} • {ev.time} • {ev.venue}
                      </p>
                    </div>

                    <button
                      onClick={() => handleDeleteEvent(ev.id)}
                      className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: FACULTY */}
          {activeTab === "faculty" && (
            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-bold text-[#142D52]">
                  Manage Faculty & Educators
                </h3>
                <p className="text-xs text-slate-500">
                  Update teacher profiles, subjects, and designations
                </p>
              </div>

              {/* Add Faculty Form */}
              <form onSubmit={handleAddFaculty} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                <h4 className="text-sm font-bold text-[#142D52] flex items-center gap-1.5">
                  <Plus className="w-4 h-4 text-[#F2B544]" />
                  Add Faculty Profile
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Teacher Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. S. K. Sharma"
                      value={newFaculty.name}
                      onChange={(e) =>
                        setNewFaculty({ ...newFaculty, name: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Designation / Role
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Senior Mathematics Teacher"
                      value={newFaculty.designation}
                      onChange={(e) =>
                        setNewFaculty({ ...newFaculty, designation: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Subject / Discipline
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Mathematics & Science"
                      value={newFaculty.subject}
                      onChange={(e) =>
                        setNewFaculty({ ...newFaculty, subject: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Experience
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 8+ Years Experience"
                      value={newFaculty.experience}
                      onChange={(e) =>
                        setNewFaculty({ ...newFaculty, experience: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Short Bio / Pedagogical Focus
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Short teacher introduction..."
                    value={newFaculty.bio}
                    onChange={(e) =>
                      setNewFaculty({ ...newFaculty, bio: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl font-bold text-xs bg-[#142D52] text-white hover:bg-[#0c1c33] transition-colors cursor-pointer"
                >
                  Save Educator Profile
                </button>
              </form>

              {/* Faculty List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {faculty.map((f) => (
                  <div
                    key={f.id}
                    className="p-4 rounded-xl border border-slate-200 flex items-start justify-between gap-3 bg-white"
                  >
                    <div>
                      <h5 className="font-bold text-sm text-[#142D52]">{f.name}</h5>
                      <p className="text-xs font-semibold text-[#16866B]">{f.designation}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5">{f.subject} • {f.experience}</p>
                    </div>

                    <button
                      onClick={() => handleDeleteFaculty(f.id)}
                      className="p-1.5 text-red-500 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 7: SETTINGS & STATS */}
          {activeTab === "settings" && settings && (
            <div className="space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#142D52]">
                  School Information & Verified Statistics
                </h3>
                <p className="text-xs text-slate-500">
                  Update verified student counts, teacher metrics, phone numbers, and visiting hours
                </p>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      School Name
                    </label>
                    <input
                      type="text"
                      value={settings.schoolName}
                      onChange={(e) =>
                        setSettings({ ...settings, schoolName: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      UDISE Code
                    </label>
                    <input
                      type="text"
                      disabled
                      value={settings.udise}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-slate-100 text-slate-500 cursor-not-allowed"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Verified Students Count
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 320+"
                      value={settings.verifiedStudentsCount}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          verifiedStudentsCount: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Verified Teachers Count
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 18+"
                      value={settings.verifiedTeachersCount}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          verifiedTeachersCount: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Classroom Count
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 12+"
                      value={settings.classroomCount}
                      onChange={(e) =>
                        setSettings({
                          ...settings,
                          classroomCount: e.target.value,
                        })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Office Telephone
                    </label>
                    <input
                      type="text"
                      value={settings.phone}
                      onChange={(e) =>
                        setSettings({ ...settings, phone: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#142D52] mb-1">
                      Official Email
                    </label>
                    <input
                      type="email"
                      value={settings.email}
                      onChange={(e) =>
                        setSettings({ ...settings, email: e.target.value })
                      }
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Campus Address
                  </label>
                  <input
                    type="text"
                    value={settings.address}
                    onChange={(e) =>
                      setSettings({ ...settings, address: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#142D52] mb-1">
                    Parent Visiting Hours
                  </label>
                  <input
                    type="text"
                    value={settings.visitingHours}
                    onChange={(e) =>
                      setSettings({ ...settings, visitingHours: e.target.value })
                    }
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl font-bold text-xs bg-[#142D52] text-white hover:bg-[#0c1c33] transition-colors cursor-pointer"
                >
                  Save Settings & Statistics
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

