import { Cards, Lead } from "@/components/sections";
import { posts } from "@/content";

export const metadata = {
  title: "Engineering notes",
  description: "Engineering notes on the PROTM API, RFID processing at BIAL and reconciliation in EAMS.",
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
