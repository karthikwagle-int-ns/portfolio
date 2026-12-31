import { education } from "./career";

export type StoryIcon = "education" | "interests" | "journey" | "goals";

export type Story = {
  id: StoryIcon;
  label: string;
  title: string;
  body: string;
  points: string[];
  /** Tailwind gradient classes for the card backdrop. */
  tone: string;
};

export const stories: Story[] = [
  {
    id: "education",
    label: "Education",
    title: "Computer Science Engineer",
    body: `${education.degree}, ${education.period}.`,
    points: [education.institute, education.place, `CGPA ${education.cgpa}`],
    tone: "from-violet-600/70 via-indigo-950 to-ink",
  },
  {
    id: "interests",
    label: "Interests",
    title: "What I like building",
    body: "Products where solid engineering meets practical AI.",
    points: [
      "Full stack web development",
      ".NET and REST API backends",
      "AI and computer vision",
      "Application modernisation",
      "IoT with ESP32",
    ],
    tone: "from-fuchsia-600/65 via-purple-950 to-ink",
  },
  {
    id: "journey",
    label: "Journey",
    title: "From campus to industry",
    body: "Learning by shipping, one project at a time.",
    points: [
      "Started B.E. in Computer Science in 2022",
      "1st Place, COMEDKARES Innovation Hub, 2024",
      "Full Stack Developer Intern at Manipal Technologies, 2026",
      "Built an AI virtual try-on as my final-year major project",
      "Now with the App Modernisation team at Niveus Solutions",
    ],
    tone: "from-amber-600/60 via-rose-950 to-ink",
  },
  {
    id: "goals",
    label: "Goals",
    title: "Where I'm heading",
    body: "To grow into a software engineer who owns products end to end.",
    points: [
      "Deepen full stack and cloud engineering skills",
      "Turn AI prototypes into dependable products",
      "Help teams modernise applications with care",
    ],
    tone: "from-sky-600/60 via-slate-900 to-ink",
  },
];
