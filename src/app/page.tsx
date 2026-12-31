import { Portfolio } from "@/components/Portfolio";
import { education } from "@/data/career";
import { profile, siteUrl } from "@/data/profile";
import { skillGroups } from "@/data/skills";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.username,
  jobTitle: "Software Engineer",
  url: siteUrl,
  image: `${siteUrl}${profile.avatar}`,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Udupi", addressRegion: "Karnataka", addressCountry: "IN" },
  alumniOf: education.institute,
  knowsAbout: skillGroups.flatMap((g) => g.skills.map((s) => s.name)),
  sameAs: [profile.github, profile.linkedin],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Portfolio />
    </>
  );
}
