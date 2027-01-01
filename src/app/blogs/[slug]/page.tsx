import { Suspense } from "react";
import type { Metadata } from "next";
import Loading from "@/app/loading";
import { notFound } from "next/navigation";
import { StoryPage } from "@/components/sections";
import { posts as entries, profile } from "@/content";
import { getSiteUrl } from "@/lib/site";

type Props = PageProps<"/blogs/[slug]">;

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
  const path = `/blogs/${entry.slug}`;
  const image = `/images/${entry.image}.webp`;

  return {
    title: entry.title,
    description: entry.summary,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: {
      type: "article",
      title: `${entry.title} | ${profile.name}`,
      description: entry.summary,
      url: siteUrl ? path : undefined,
      images: [{ url: image, alt: entry.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${entry.title} | ${profile.name}`,
      description: entry.summary,
      images: [image],
    },
  };
}

async function Detail(props: Pick<Props, "params">) {
  return <StoryPage entry={await findEntry(props)} group="blogs" />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<Loading />}>
      <Detail params={params} />
    </Suspense>
  );
}
