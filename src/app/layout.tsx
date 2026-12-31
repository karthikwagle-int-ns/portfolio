import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { profile, siteUrl } from "@/data/profile";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });

const title = `${profile.name} (@${profile.username}) · Full Stack Developer`;
const description = `${profile.name} is a ${profile.headline} from ${profile.location}. Explore full stack, AI/ML and ESP32 projects, skills and experience.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: `%s · ${profile.name}` },
  description,
  keywords: [
    profile.name,
    "Full Stack Developer",
    "Software Engineer",
    "AI projects",
    "React",
    "ASP.NET Core",
    "Node.js",
    "Udupi",
    "Karnataka",
  ],
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title,
    description,
    siteName: profile.name,
    locale: "en_IN",
    username: profile.username,
  },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport: Viewport = { themeColor: "#07070c", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jetbrains.variable} antialiased`} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col font-sans">{children}</body>
    </html>
  );
}
