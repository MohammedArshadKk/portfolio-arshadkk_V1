import { Cards, Featured, Lead, PublishedPackage } from "@/components/sections";
import { projects } from "@/content";

export const metadata = {
  title: "Projects",
  description:
    "Eight projects in e-commerce, payroll, team collaboration, parking, airport operations and supply chain tracking, plus an open-source Flutter package.",
};

export default function Projects() {
  return (
    <>
      <Featured index />
      <section className="frame block related">
        <Lead title="More projects" />
        <Cards entries={projects.slice(4)} group="projects" />
      </section>
      <PublishedPackage />
    </>
  );
}
