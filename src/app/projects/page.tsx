import type { Metadata } from "next";
import { PublishedPackage } from "@/components/published-package";
import { plugin, profile, projects } from "@/content";
import { getSiteUrl, jsonLdScript } from "@/lib/site";
import { ProjectsArchive } from "./projects-archive";

const siteUrl = getSiteUrl();
const projectsDescription =
  "Projects by Mohammed Arshad KK (Arshad KK): EAMS payroll platform, PROTM e-commerce, TIMS airport RFID tracking, PMS parking entry-exit, Mattermost collaboration, RFID vehicle direction detection, VPMS valet apps, Schneider Electric Hub & Spoke, and msal_auth_plugin.";

export const metadata: Metadata = {
  title: "Projects",
  description: projectsDescription,
  keywords: [
    "Mohammed Arshad KK projects",
    "Arshad KK projects",
    "Flutter projects",
    "Node.js backend projects",
    "IoT RFID projects",
    "EAMS",
    "PROTM",
    "TIMS BIAL",
    "PMS parking system",
    "VPMS valet",
    "Hub and Spoke",
    "msal_auth_plugin",
  ],
  alternates: siteUrl ? { canonical: "/projects" } : undefined,
  openGraph: {
    title: `Projects | ${profile.name}`,
    description: projectsDescription,
    url: siteUrl ? "/projects" : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `Projects | ${profile.name}`,
    description: projectsDescription,
  },
};

export default function Projects() {
  const allProjects = [...projects, plugin];
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Projects | ${profile.name}`,
    description: projectsDescription,
    ...(siteUrl ? { url: `${siteUrl}/projects` } : {}),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: allProjects.map((entry, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: entry.title,
        description: entry.summary,
        ...(siteUrl ? { url: `${siteUrl}/projects/${entry.slug}` } : {}),
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdScript(structuredData) }}
      />
      <ProjectsArchive projects={projects} />
      <PublishedPackage />
    </>
  );
}
