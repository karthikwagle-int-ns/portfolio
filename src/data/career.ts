export type Role = {
  company: string;
  role: string;
  /** Optional, e.g. "Jan 2026 – Jun 2026". */
  period?: string;
  location?: string;
  project?: string;
  current?: boolean;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Niveus Solutions",
    role: "App Modernisation Team",
    current: true,
    points: ["Currently working with the application modernisation team."],
  },
  {
    company: "Manipal Technologies Limited",
    role: "Full Stack Developer Intern",
    period: "Feb 2026 – May 2026",
    location: "Manipal",
    project: "Enterprise Risk Management (ERM) Web Application",
    points: [
      "Contributed to an application tracking organisational risk across four roles: Admin, Risk Champion, Risk Owner and Risk Officer.",
      "Built and maintained frontend, backend and database components using C#, ASP.NET Core, HTML, CSS, JavaScript and MariaDB.",
      "Created and integrated RESTful APIs and CRUD workflows.",
      "Worked with SQL and MariaDB stored procedures for application data workflows.",
      "Contributed to authentication and role-based access control.",
      "Debugged issues and collaborated using Git in an Agile workflow.",
    ],
  },
];

export const education = {
  institute: "Shri Madhwa Vadiraja Institute of Technology and Management",
  place: "Bantakal",
  degree: "B.E. in Computer Science and Engineering",
  period: "2022 – 2026",
  cgpa: "8.37/10",
};

export const certifications = [
  { name: "Oracle Cloud Infrastructure 2025 Certified Generative AI Professional", issuer: "Oracle" },
  { name: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate", issuer: "Oracle" },
  { name: "Oracle Cloud Infrastructure 2025 Foundations Associate", issuer: "Oracle" },
];

export const achievements = [
  {
    title: "Winner, 1st Place",
    event: "COMEDKARES Innovation Hub (Social Innovation)",
    date: "September 2024",
  },
];
