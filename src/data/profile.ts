export const profile = {
  name: "Karthik Wagle",
  username: "karthikwagle",
  headline: "Full Stack Developer | AI Enthusiast | Software Engineer",
  currently: "App Modernisation team at Niveus Solutions",
  location: "Udupi, Karnataka, India",
  avatar: "/profile.jpg",
  email: "karthikwagle2004@gmail.com",
  github: "https://github.com/KarthikWagle",
  linkedin: "https://www.linkedin.com/in/karthik-wagle-9547742b2/",
  /** Public file in /public. Everything in the PDF is visible to anyone. */
  resumeUrl: "/Karthik-Wagle-Resume.pdf",
};

export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
