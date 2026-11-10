import fs from "fs";
import path from "path";

const DATA_DIR = path.join(process.cwd(), "src", "data");

function ensureDirectoryExists() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJsonFile<T>(filename: string, fallback: T): T {
  try {
    ensureDirectoryExists();
    const filePath = path.join(DATA_DIR, filename);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify(fallback, null, 2), "utf8");
      return fallback;
    }
    const content = fs.readFileSync(filePath, "utf8");
    return JSON.parse(content) as T;
  } catch (error) {
    console.error(`Error reading ${filename}:`, error);
    return fallback;
  }
}

function writeJsonFile<T>(filename: string, data: T): boolean {
  try {
    ensureDirectoryExists();
    const filePath = path.join(DATA_DIR, filename);
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error(`Error writing ${filename}:`, error);
    return false;
  }
}

export interface Notice {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  isImportant: boolean;
  downloadUrl?: string;
  published: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
  caption: string;
  published: boolean;
}

export interface EventItem {
  id: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  category: string;
  description: string;
  imageUrl?: string;
}

export interface FacultyMember {
  id: string;
  name: string;
  designation: string;
  subject: string;
  experience: string;
  imageUrl: string;
  bio: string;
}

export interface EnquiryItem {
  id: string;
  parentName: string;
  studentName: string;
  targetClass: string;
  phone: string;
  email?: string;
  message: string;
  status: "New" | "Contacted" | "Enrolled" | "Archived";
  createdAt: string;
}

export interface SchoolSettings {
  schoolName: string;
  tagline: string;
  udise: string;
  established: number;
  headName: string;
  headTitle: string;
  address: string;
  phone: string;
  email: string;
  officeHours: string;
  visitingHours: string;
  admissionsOpen: boolean;
  academicYear: string;
  gradesOffered: string;
  verifiedStudentsCount: string;
  verifiedTeachersCount: string;
  classroomCount: string;
  campusArea: string;
  transportAvailable: string;
}

// Notices Storage
export function getNotices(): Notice[] {
  return readJsonFile<Notice[]>("notices.json", []);
}

export function createNotice(notice: Omit<Notice, "id">): Notice {
  const list = getNotices();
  const newNotice: Notice = {
    ...notice,
    id: `not-${Date.now()}`,
  };
  list.unshift(newNotice);
  writeJsonFile("notices.json", list);
  return newNotice;
}

export function updateNotice(id: string, updates: Partial<Notice>): Notice | null {
  const list = getNotices();
  const index = list.findIndex((n) => n.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...updates };
  writeJsonFile("notices.json", list);
  return list[index];
}

export function deleteNotice(id: string): boolean {
  const list = getNotices();
  const filtered = list.filter((n) => n.id !== id);
  if (filtered.length === list.length) return false;
  return writeJsonFile("notices.json", filtered);
}

// Gallery Storage
export function getGallery(): GalleryItem[] {
  return readJsonFile<GalleryItem[]>("gallery.json", []);
}

export function createGalleryItem(item: Omit<GalleryItem, "id">): GalleryItem {
  const list = getGallery();
  const newItem: GalleryItem = {
    ...item,
    id: `gal-${Date.now()}`,
  };
  list.unshift(newItem);
  writeJsonFile("gallery.json", list);
  return newItem;
}

export function deleteGalleryItem(id: string): boolean {
  const list = getGallery();
  const filtered = list.filter((g) => g.id !== id);
  return writeJsonFile("gallery.json", filtered);
}

// Events Storage
export function getEvents(): EventItem[] {
  return readJsonFile<EventItem[]>("events.json", []);
}

export function createEvent(item: Omit<EventItem, "id">): EventItem {
  const list = getEvents();
  const newItem: EventItem = {
    ...item,
    id: `evt-${Date.now()}`,
  };
  list.unshift(newItem);
  writeJsonFile("events.json", list);
  return newItem;
}

export function deleteEvent(id: string): boolean {
  const list = getEvents();
  const filtered = list.filter((e) => e.id !== id);
  return writeJsonFile("events.json", filtered);
}

// Faculty Storage
export function getFaculty(): FacultyMember[] {
  return readJsonFile<FacultyMember[]>("faculty.json", []);
}

export function createFaculty(item: Omit<FacultyMember, "id">): FacultyMember {
  const list = getFaculty();
  const newItem: FacultyMember = {
    ...item,
    id: `fac-${Date.now()}`,
  };
  list.push(newItem);
  writeJsonFile("faculty.json", list);
  return newItem;
}

export function updateFaculty(id: string, updates: Partial<FacultyMember>): FacultyMember | null {
  const list = getFaculty();
  const index = list.findIndex((f) => f.id === id);
  if (index === -1) return null;
  list[index] = { ...list[index], ...updates };
  writeJsonFile("faculty.json", list);
  return list[index];
}

export function deleteFaculty(id: string): boolean {
  const list = getFaculty();
  const filtered = list.filter((f) => f.id !== id);
  return writeJsonFile("faculty.json", filtered);
}

// Enquiries Storage
export function getEnquiries(): EnquiryItem[] {
  return readJsonFile<EnquiryItem[]>("enquiries.json", []);
}

export function createEnquiry(item: Omit<EnquiryItem, "id" | "status" | "createdAt">): EnquiryItem {
  const list = getEnquiries();
  const newEnquiry: EnquiryItem = {
    ...item,
    id: `enq-${Date.now()}`,
    status: "New",
    createdAt: new Date().toISOString(),
  };
  list.unshift(newEnquiry);
  writeJsonFile("enquiries.json", list);
  return newEnquiry;
}

export function updateEnquiryStatus(id: string, status: EnquiryItem["status"]): boolean {
  const list = getEnquiries();
  const item = list.find((e) => e.id === id);
  if (!item) return false;
  item.status = status;
  return writeJsonFile("enquiries.json", list);
}

export function deleteEnquiry(id: string): boolean {
  const list = getEnquiries();
  const filtered = list.filter((e) => e.id !== id);
  return writeJsonFile("enquiries.json", filtered);
}

// Settings Storage
export function getSettings(): SchoolSettings {
  return readJsonFile<SchoolSettings>("settings.json", {
    schoolName: "Golden Future Public School",
    tagline: "Building Bright Minds, Shaping Better Futures",
    udise: "09700319516",
    established: 2015,
    headName: "Rajdev Maurya",
    headTitle: "School Head & Administrator",
    address: "Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh - 231216",
    phone: "+91 94158 00000",
    email: "contact@goldenfuturemadhupur.edu.in",
    officeHours: "Monday to Saturday, 8:00 AM – 2:30 PM",
    visitingHours: "10:00 AM – 1:00 PM (Working days)",
    admissionsOpen: true,
    academicYear: "2026 - 2027",
    gradesOffered: "Classes 1 to 8",
    verifiedStudentsCount: "320+",
    verifiedTeachersCount: "18+",
    classroomCount: "12+",
    campusArea: "Spacious Green Campus",
    transportAvailable: "Local coverage across Madhupur and Robertsganj",
  });
}

export function updateSettings(data: Partial<SchoolSettings>): SchoolSettings {
  const current = getSettings();
  const updated = { ...current, ...data };
  writeJsonFile("settings.json", updated);
  return updated;
}

