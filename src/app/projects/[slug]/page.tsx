import { Suspense } from "react";
import Loading from "@/app/loading";
import { notFound } from "next/navigation";
import { StoryPage } from "@/components/sections";
import { projects, plugin } from "@/content";

const entries = [...projects, plugin];

type Props = PageProps<"/projects/[slug]">;

export function generateStaticParams() {
  return entries.map(({ slug }) => ({ slug }));
}

async function findEntry({ params }: Pick<Props, "params">) {
  const { slug } = await params;
  return entries.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  const entry = await findEntry(props);
  return { title: entry.title, description: entry.summary };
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
