import type { Metadata } from "next";
import { Cards, Lead } from "@/components/sections";
import { posts, profile } from "@/content";
import { getSiteUrl } from "@/lib/site";

const siteUrl = getSiteUrl();
const notesDescription =
  "Engineering notes by Mohammed Arshad KK (Arshad KK) on PROTM API performance, high-speed RFID processing at BIAL, and automated bank reconciliation in EAMS.";

export const metadata: Metadata = {
  title: "Engineering notes",
  description: notesDescription,
  alternates: siteUrl ? { canonical: "/blogs" } : undefined,
  openGraph: {
    title: `Engineering notes | ${profile.name}`,
    description: notesDescription,
    url: siteUrl ? "/blogs" : undefined,
  },
  twitter: {
    card: "summary_large_image",
    title: `Engineering notes | ${profile.name}`,
    description: notesDescription,
  },
};

export default function Blogs() {
  return (
    <section className="frame block journal">
      <Lead
        main
        title="Engineering notes"
        text="A closer look at how I improved API performance, processed RFID scans and automated bank reconciliation."
      />
      <Cards featured entries={posts.slice(0, 1)} group="blogs" />
      <Cards entries={posts.slice(1)} group="blogs" />
    </section>
  );
}
