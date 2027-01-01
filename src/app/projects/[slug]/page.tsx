import { Suspense } from "react";
import type { Metadata } from "next";
import Loading from "@/app/loading";
import { notFound } from "next/navigation";
import { StoryPage } from "@/components/sections";
import { plugin, profile, projects } from "@/content";
import { getSiteUrl } from "@/lib/site";

const entries = [...projects, plugin];

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return entries.map(({ slug }) => ({ slug }));
}

async function findEntry({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  return entries.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const entry = await findEntry(props);
  const siteUrl = getSiteUrl();
  const path = `/projects/${entry.slug}`;
  const image = entry.image !== "msal" ? `/images/${entry.image}.webp` : undefined;

  return {
    title: entry.title,
    description: entry.summary,
    keywords: [...(entry.tools ?? []), entry.title, profile.name, "Arshad KK"],
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      title: `${entry.title} | ${profile.name}`,
      description: entry.summary,
      url: siteUrl ? path : undefined,
      ...(image ? { images: [{ url: image, alt: entry.alt }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | ${profile.name}`,
      description: entry.summary,
      ...(image ? { images: [image] } : {}),
    },
  };
}

async function Detail(props: Pick<Props, "params">) {
  return <StoryPage entry={await findEntry(props)} group="projects" />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}
