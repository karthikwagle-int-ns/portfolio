import { achievements, certifications, education, experience } from "./career";
import { profile } from "./profile";
import type { Post, Screenshot } from "./types";

const repo = (name: string) => `${profile.github}/${name}`;
const shot = (file: string, alt: string, extra?: Partial<Screenshot>): Screenshot => ({
  src: `/projects/${file}`,
  alt,
  ...extra,
});
const art = (file: string, alt: string) => shot(file, alt, { illustrative: true });

/** Grid order follows this array. Add a project here and every view updates. */
export const posts: Post[] = [
  {
    id: "vighneshwara-caterers",
    kind: "project",
    featured: true,
    title: "Vighneshwara Caterers",
    category: "Full Stack",
    summary: "Full stack bilingual catering platform with a custom menu builder.",
    description: [
      "A bilingual platform for a traditional catering business, with a dynamic dish catalogue, custom menu builder and event enquiry management.",
      "RESTful APIs are built with ASP.NET Core and Entity Framework Core on Supabase PostgreSQL, with a Next.js front end.",
    ],
    highlights: ["Multi-day meal planning", "Occasion-based filtering", "Guest management"],
    tech: ["Next.js", "ASP.NET Core", "Entity Framework Core", "PostgreSQL", "Supabase", "REST APIs"],
    images: [
      art("vighneshwara-1.svg", "Vighneshwara Caterers cover illustration with a traditional banana-leaf meal"),
      art("vighneshwara-2.svg", "Vighneshwara Caterers menu builder concept mock-up"),
    ],
  },
  {
    id: "ai-try-on",
    kind: "project",
    featured: true,
    title: "AI Try-On",
    category: "AI / ML",
    summary: "AI-powered virtual try-on: upload a photo and preview outfits on yourself.",
    description: [
      "A full stack AI-assisted application that lets people visualise clothing on their own photo, without a fitting room.",
      "A Node.js and Express.js backend connects to Python AI models for image processing and garment visualisation, with a responsive React and Tailwind CSS interface. Built as my final-year major project.",
    ],
    highlights: [
      "Person detection with YOLOv8",
      "Generative clothing swap with Google Gemini",
      "API keys kept out of the codebase with environment variables",
    ],
    tech: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Express.js", "Python", "FastAPI", "YOLOv8", "Google Gemini"],
    images: [
      shot("tryon-1.webp", "AI Try-On landing page"),
      shot("tryon-2.webp", "AI Try-On photo upload screen"),
    ],
    repo: repo("ai-virtual-try-on"),
  },
  {
    id: "ai-finguard",
    kind: "project",
    featured: true,
    title: "AI FinGuard",
    category: "AI / ML",
    summary: "AI-assisted anti-money-laundering investigation prototype.",
    description: [
      "A Python prototype that walks a suspicious transaction through an end-to-end AML investigation and produces a structured report.",
      "LangGraph orchestrates the agents: rule-based checks run first, relevant policy snippets are retrieved, then an LLM writes a risk summary with a deterministic fallback. A human analyst reviews every result.",
    ],
    highlights: [
      "Flags unusual amounts, high frequency and new beneficiaries",
      "FastAPI backend with a Streamlit dashboard",
      "Runs on synthetic data only",
    ],
    tech: ["Python", "LangGraph", "OpenAI API", "FastAPI", "Streamlit", "pytest"],
    images: [
      art("finguard-1.svg", "AI FinGuard cover illustration"),
      art("finguard-2.svg", "Diagram of the AI FinGuard investigation workflow"),
    ],
    repo: repo("AI_finguard"),
  },
  {
    id: "smart-key-bunch",
    kind: "project",
    featured: true,
    title: "Smart Key Bunch",
    category: "IoT / ESP32",
    summary: "ESP32 key finder with a PIN-protected web panel that works without internet.",
    description: [
      "An ESP32-based smart key-finding system. The board runs its own Wi-Fi hotspot, so keys can be located without an internet connection.",
      "A PIN-protected web page activates a buzzer and LED, and a Bluetooth Low Energy characteristic offers a second trigger. The public repository and its screens use the project's other name, Smart Jewellery Box.",
    ],
    highlights: [
      "Self-hosted Wi-Fi hotspot and web server",
      "PIN login with a 3-minute session timeout",
      "Buzzer and LED indicators",
    ],
    tech: ["ESP32", "Arduino C++", "Wi-Fi AP", "BLE", "HTML / CSS"],
    images: [
      art("keybunch-1.svg", "Smart Key Bunch cover illustration"),
      shot("esp-1.webp", "Finder panel served by the ESP32"),
      shot("esp-2.webp", "PIN login screen served by the ESP32"),
    ],
    repo: repo("Smart_jewellery_box"),
  },
  {
    id: "civic-issue-reporting",
    kind: "project",
    featured: true,
    title: "Civic Issue Reporting System",
    category: "Full Stack",
    summary: "Platform for citizens to report civic issues and track their status.",
    description: [
      "A full stack platform with separate citizen and administrator workflows for reporting, tracking and managing civic issues.",
    ],
    highlights: [
      "GPS location capture and image upload",
      "Authentication and REST APIs",
      "Issue status tracking",
    ],
    tech: ["React", "Node.js", "MongoDB", "REST APIs"],
    images: [
      art("civic-1.svg", "Civic Issue Reporting System cover illustration with a map pin"),
      art("civic-2.svg", "Citizen report form concept mock-up"),
    ],
  },
  {
    id: "rsa-virtual-lab",
    kind: "project",
    title: "RSA Virtual Lab",
    category: "Web App",
    summary: "Interactive lab for learning asymmetric key distribution with RSA.",
    description: [
      "A virtual lab that teaches RSA through aim, theory, objectives and procedure pages, then lets learners generate keys, encrypt a message and decrypt it in the browser.",
    ],
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion", "Supabase"],
    images: [
      shot("rsa-2.webp", "RSA simulation with key generation, encryption and decryption"),
      shot("rsa-1.webp", "RSA virtual lab aim page"),
    ],
    repo: repo("RSA_crypto"),
  },
  {
    id: "journey",
    kind: "milestone",
    title: "Coding Journey",
    category: "Journey",
    summary: "From computer science student to app modernisation.",
    description: [
      `${education.degree} at ${education.institute}, ${education.place} (${education.period}).`,
      ...experience.map((r) => `${r.current ? "Now" : "Previously"}: ${r.role} at ${r.company}.`),
    ],
    tech: [],
    images: [art("journey.svg", "Timeline from B.E. to full stack internship to app modernisation")],
  },
  {
    id: "health-monitor",
    kind: "project",
    title: "AI Health Monitor",
    category: "AI / ML",
    summary: "Diabetes risk prediction with a simple monitoring dashboard.",
    description: [
      "A Flask application that estimates diabetes risk from eight health metrics using a trained Random Forest model and logs each assessment to a monitoring table.",
      "Built for learning. It is not a medical tool.",
    ],
    tech: ["Python", "Flask", "scikit-learn", "pandas", "HTML / CSS"],
    images: [shot("chronic-1.webp", "AI Health Monitor patient metrics form")],
    repo: repo("Ai_Chronic_disease_predictnMonitor"),
  },
  {
    id: "achievement",
    kind: "milestone",
    title: "COMEDKARES Winner",
    category: "Achievement",
    summary: achievements.map((a) => `${a.title}, ${a.event}`).join("; "),
    description: achievements.map((a) => `${a.title} at ${a.event}, ${a.date}.`),
    tech: [],
    images: [art("achievement.svg", "First place trophy illustration")],
  },
  {
    id: "certifications",
    kind: "milestone",
    title: "Certifications",
    category: "Certification",
    summary: `${certifications.length} Oracle Cloud Infrastructure certifications.`,
    description: certifications.map((c) => `${c.name}.`),
    tech: [],
    images: [art("certification.svg", "Certification badge illustration")],
  },
  {
    id: "cse-website",
    kind: "project",
    title: "CSE Department Website",
    category: "Web App",
    summary: "Multi-page React site for a Computer Science department and project team.",
    description: [
      "A responsive, multi-page website covering the department, the team and the virtual try-on project idea, with login and registration screens.",
    ],
    tech: ["React", "Vite", "Tailwind CSS", "React Router", "Framer Motion"],
    images: [shot("cse-1.webp", "CSE department website home page")],
    repo: repo("React-mini-project"),
    demo: "https://react-mini11111.netlify.app",
  },
];

export const projects = posts.filter((p) => p.kind === "project");
