import { MoveDown } from "lucide-react";
import { Career } from "@/components/career";
import { Contact, Lead, More, Portrait, Services } from "@/components/sections";
import { SkillShowcase } from "@/components/skill-showcase";
import { profile } from "@/content";

export const metadata = {
  title: "About",
  description: profile.bio,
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
