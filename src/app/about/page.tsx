import type { Metadata } from "next";
import { MoveDown } from "lucide-react";
import { Career } from "@/components/career";
import { Contact, Lead, More, Portrait, Services } from "@/components/sections";
import { SkillShowcase } from "@/components/skill-showcase";
import { profile } from "@/content";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const aboutDescription =
  "About Mohammed Arshad KK (Arshad KK), a Software Development Engineer and Mobile Application Developer at Liquidlab Infosystems specializing in Flutter apps, Node.js backend engineering, full-stack platforms, and real-time IoT systems.";

export const metadata: Metadata = {
  title: "About",
  description: aboutDescription,
  alternates: siteUrl ? { canonical: "/about" } : undefined,
  openGraph: {
    title: `About | ${profile.name}`,
    description: aboutDescription,
    url: siteUrl ? "/about" : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `About | ${profile.name}`,
    description: aboutDescription,
  },
};

export default function About() {
  return (
    <>
      <section className="frame about-intro">
        <div>
          <Lead main title="About me" text={profile.name + " · " + profile.title} />
          <p>{profile.bio}</p>
          <p>{profile.stack}</p>
          <div className="actions">
            <a className="pill" href="#experience">
              My experience <MoveDown size={18} aria-hidden />
            </a>
            <More href="/projects">Explore projects</More>
          </div>
        </div>
        <Portrait />
      </section>
      <div className="frame about-services" id="services" tabIndex={-1}>
        <Services />
      </div>
      <SkillShowcase />
      <Career />
      <Contact />
    </>
  );
}
