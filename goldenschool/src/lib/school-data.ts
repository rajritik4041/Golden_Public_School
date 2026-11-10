export interface SchoolInfo {
  name: string;
  tagline: string;
  udise: string;
  established: number;
  type: string;
  grades: string;
  medium: string;
  location: {
    address: string;
    village: string;
    block: string;
    district: string;
    state: string;
    pincode: string;
    coordinates?: { lat: number; lng: number };
  };
  contact: {
    phonePlaceholder: string;
    emailPlaceholder: string;
    officeHours: string;
    visitingHours: string;
  };
  leadership: {
    headName: string;
    headTitle: string;
  };
}

export const SCHOOL_INFO: SchoolInfo = {
  name: "Golden Future Public School",
  tagline: "Building Bright Minds, Shaping Better Futures",
  udise: "09700319516",
  established: 2015,
  type: "Co-educational Institution",
  grades: "Classes 1 to 8 (Primary & Upper Primary)",
  medium: "English Medium (as per registered public records)",
  location: {
    address: "Madhupur, Bat Bantara, Robertsganj, Sonbhadra, Uttar Pradesh - 231216",
    village: "Madhupur",
    block: "Bat Bantara / Robertsganj",
    district: "Sonbhadra",
    state: "Uttar Pradesh",
    pincode: "231216",
  },
  contact: {
    phonePlaceholder: "+91 9415X XXXXX (Office) / +91 9838X XXXXX",
    emailPlaceholder: "info@goldenfuturemadhupur.edu.in",
    officeHours: "Monday – Saturday: 8:00 AM – 2:30 PM",
    visitingHours: "Parent Visiting Hours: 10:00 AM – 1:00 PM (Working days)",
  },
  leadership: {
    headName: "Rajdev Maurya",
    headTitle: "School Head & Administrator",
  },
};

export interface NavDropdownItem {
  name: string;
  href: string;
  desc?: string;
}

export interface NavItem {
  name: string;
  href: string;
  dropdown?: NavDropdownItem[];
}

export const NAV_LINKS: NavItem[] = [
  { name: "Home", href: "/" },
  {
    name: "About Us",
    href: "/about",
    dropdown: [
      { name: "About School", href: "/about", desc: "History, vision & campus overview" },
      { name: "Vision & Mission", href: "/about/vision-mission", desc: "Our core goals & principles" },
      { name: "Chairman & Management", href: "/about/management", desc: "School governance & leadership" },
      { name: "Principal's Message", href: "/about/principal-message", desc: "Educational philosophy & welcome" },
      { name: "Our Faculty", href: "/about/faculty", desc: "Meet our dedicated educators" },
    ],
  },
  {
    name: "Academics",
    href: "/academics",
    dropdown: [
      { name: "Academic Overview", href: "/academics", desc: "Curriculum & teaching methodology" },
      { name: "Pre-Primary Wing", href: "/academics/pre-primary", desc: "Foundational early learning" },
      { name: "Primary Education (1-5)", href: "/academics/primary", desc: "Core skills & thematic discovery" },
      { name: "Upper Primary (6-8)", href: "/academics/upper-primary", desc: "Conceptual & practical learning" },
    ],
  },
  {
    name: "Admissions",
    href: "/admissions",
    dropdown: [
      { name: "Admission Overview", href: "/admissions", desc: "How to join Golden Future" },
      { name: "Admission Procedure", href: "/admissions/procedure", desc: "Step-by-step application flow" },
      { name: "Eligibility & Documents", href: "/admissions/eligibility", desc: "Age criteria & required paperwork" },
      { name: "Fee Structure", href: "/admissions/fee-structure", desc: "Fee policy & official schedule" },
    ],
  },
  {
    name: "Facilities",
    href: "/facilities",
  },
  {
    name: "Activities",
    href: "/activities",
  },
  {
    name: "Achievements",
    href: "/achievements",
  },
  {
    name: "Gallery",
    href: "/gallery",
  },
  {
    name: "Notices",
    href: "/notices",
  },
  {
    name: "Contact Us",
    href: "/contact",
  },
];

