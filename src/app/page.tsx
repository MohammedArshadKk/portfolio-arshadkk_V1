import { Contact, Featured, Intro } from "@/components/sections";
import { PublishedPackage } from "@/components/published-package";
import { SkillShowcase } from "@/components/skill-showcase";

export default function Home() {
  return (
    <>
      <Intro />
      <PublishedPackage />
      <Featured />
      <SkillShowcase />
      <Contact />
    </>
  );
}
