import { Contact, Featured, Intro } from "@/components/sections";
import { PublishedPackage } from "@/components/published-package";
import { SkillShowcase } from "@/components/skill-showcase";
import { Career } from "@/components/career";
import { education, job, plugin, profile } from "@/content";
import { getSiteUrl, jsonLdScript } from "@/lib/site";

export default function Home() {
  const siteUrl = getSiteUrl();
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: profile.name,
        alternateName: ["Arshad KK", "Mohammed Arshad KK Portfolio"],
        ...(siteUrl ? { url: siteUrl } : {}),
        author: {
          "@type": "Person",
          name: profile.name,
        },
      },
      {
        "@type": "Person",
        name: profile.name,
        alternateName: ["Arshad KK", "MohammedArshadKk"],
        jobTitle: profile.title,
        description: profile.stack,
        ...(siteUrl
          ? {
              url: siteUrl,
              image: `${siteUrl}/images/arshad-portrait.webp`,
            }
          : {}),
        worksFor: {
          "@type": "Organization",
          name: job.company,
        },
        alumniOf: education.map(([, school]) => ({
          "@type": "EducationalOrganization",
          name: school,
        })),
        knowsAbout: [
          "Software Engineering",
          "Software Development",
          "Mobile Application Development",
          "Flutter Development",
          "Node.js",
          "Backend Development",
          "Full-Stack Development",
          "IoT Systems",
          "RFID",
          "MQTT",
          "WebSockets",
          "WebRTC",
          "MongoDB",
          "PostgreSQL",
          "Redis",
          "Docker",
          "AWS",
        ],
        sameAs: [profile.github, profile.linkedin, profile.leetcode, plugin.links[0][1]],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }}
      />
      <Intro />
      <PublishedPackage />
      <Featured />
      <SkillShowcase />
      <Career />
      <Contact />
    </>
  );
}
