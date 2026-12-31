export type Skill = {
  name: string;
  color: string;
  /** File name in /public/skills (without ".svg"). */
  logo?: string;
  /** Near-black logos are drawn in white so they show on the dark theme. */
  white?: boolean;
  /** Text badge for skills that have no official logo. */
  mark?: string;
};

export type SkillGroup = {
  id: "programming" | "frontend" | "backend" | "database" | "tools";
  title: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    title: "Programming",
    skills: [
      { name: "C#", logo: "csharp", color: "#b79cff" },
      { name: "Java", logo: "java", color: "#ffa15c" },
      { name: "Python", logo: "python", color: "#7cb8ff" },
      { name: "JavaScript", logo: "javascript", color: "#f7df5e" },
      { name: "C", logo: "c", color: "#93c5fd" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", logo: "react", color: "#6fdcff" },
      { name: "HTML", logo: "html5", color: "#ff8a65" },
      { name: "CSS", logo: "css3", color: "#6ea8ff" },
      { name: "Next.js", logo: "nextjs", color: "#e5e7eb" },
      { name: "Tailwind CSS", logo: "tailwindcss", color: "#67e8f9" },
      { name: "AngularJS", logo: "angularjs", color: "#fb7185" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "ASP.NET Core", logo: "aspnetcore", color: "#a78bfa" },
      { name: "Node.js", logo: "nodejs", color: "#86d46b" },
      { name: "Express.js", logo: "express", white: true, color: "#e5e7eb" },
      { name: ".NET", logo: "dotnet", color: "#7dd3fc" },
      { name: "FastAPI", logo: "fastapi", color: "#5eead4" },
      { name: "REST APIs", mark: "API", color: "#fcd34d" },
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: [
      { name: "SQL", mark: "SQL", color: "#f9a8d4" },
      { name: "MySQL", logo: "mysql", white: true, color: "#67c1e3" },
      { name: "MariaDB", logo: "mariadb", white: true, color: "#d6a77a" },
      { name: "MongoDB", logo: "mongodb", color: "#6ee7a0" },
      { name: "PostgreSQL", logo: "postgresql", color: "#7dd3fc" },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Git", logo: "git", color: "#ff7a68" },
      { name: "GitHub", logo: "github", white: true, color: "#e5e7eb" },
      { name: "Docker", logo: "docker", color: "#5cb8ff" },
      { name: "VS Code", logo: "vscode", color: "#4fb3ff" },
    ],
  },
];

/** Shown as tags and not counted in the profile's "Skills" statistic. */
export const concepts = [
  "OOP",
  "Data Structures and Algorithms",
  "DBMS",
  "CRUD",
  "Authentication",
  "Role-Based Access Control",
  "Debugging",
  "Agile Development",
];

export const skillCount = skillGroups.reduce((n, g) => n + g.skills.length, 0);
