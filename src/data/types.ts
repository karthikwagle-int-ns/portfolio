export type Screenshot = {
  src: string;
  alt: string;
  /** Set for designed mock-ups so visitors never mistake them for real captures. */
  illustrative?: boolean;
};

export type PostCategory =
  | "Full Stack"
  | "AI / ML"
  | "Web App"
  | "IoT / ESP32"
  | "Certification"
  | "Achievement"
  | "Journey";

export type Post = {
  id: string;
  kind: "project" | "milestone";
  title: string;
  category: PostCategory;
  summary: string;
  description: string[];
  highlights?: string[];
  /** Leave empty until known; the UI shows a "to be added" note. */
  tech: string[];
  images: [Screenshot, ...Screenshot[]];
  repo?: string;
  demo?: string;
  featured?: boolean;
};
