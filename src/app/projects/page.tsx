import { PublishedPackage } from "@/components/published-package";
import { projects } from "@/content";
import { ProjectsArchive } from "./projects-archive";

export const metadata = {
  title: "Projects",
  description:
    "Eight projects in e-commerce, payroll, team collaboration, parking, airport operations and supply chain tracking, plus an open-source Flutter package.",
};

export default function Projects() {
  return (
    <>
      <ProjectsArchive projects={projects} />
      <PublishedPackage />
    </>
  );
}
