import { Contact, Featured, Intro, Journal, Lead } from "@/components/sections";
import { PublishedPackage } from "@/components/published-package";
import { Accordion, Counter } from "@/components/interaction";
import { skills } from "@/content";
import { Blocks, Radio, Smartphone, Zap } from "lucide-react";

export default function Home() {
  return (
    <>
      <Intro />
      <PublishedPackage />
      <Featured />
      <section className="frame block">
        <Lead title="Engineering impact" />
        <div className="proof">
          <div>
            <Zap />
            <h3>Faster storefront</h3>
            <p>
              I cut load times for PROTM’s home and product screens from up to 20 seconds to 1–2
              seconds by improving database queries and indexing.
            </p>
          </div>
          <div>
            <Radio />
            <h3>Live gate calls</h3>
            <p>
              I implemented a WebRTC signaling server and voice intercom integration in the PMS
              product solution to support real-time parking exit assistance.
            </p>
          </div>
          <div className="metric">
            <p>RFID tags decoded per second at Bengaluru International Airport</p>
            <Counter value={100} suffix="+" />
          </div>
          <div className="metric accent">
            <p>Users on PROTM’s e-commerce platform</p>
            <Counter value={100} suffix="K+" />
          </div>
          <div>
            <Smartphone />
            <h3>Warehouse tracking</h3>
            <p>
              I improved QR scanning and thermal printing for Schneider Electric’s Hub & Spoke apps on
              phones and tablets.
            </p>
          </div>
          <div>
            <Blocks />
            <h3>Team workflows</h3>
            <p>
              I extended a self-hosted Mattermost platform with scheduled and keyword-triggered workflows
              backed by PostgreSQL.
            </p>
          </div>
        </div>
      </section>
      <section className="frame block faq">
        <Lead
          title="Technical skills"
          text="The languages, tools and platforms I use across backend, mobile and web development."
        />
        <Accordion rows={skills} />
      </section>
      <Journal />
      <Contact />
    </>
  );
}
