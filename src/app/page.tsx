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
              Parallel queries and MongoDB indexes brought PROTM’s home screen load time down from 15–20
              seconds to under two.
            </p>
          </div>
          <div>
            <Radio />
            <h3>Live gate calls</h3>
            <p>
              I built WebRTC signaling for two-way voice calls between parking kiosks and operator
              tablets at Lulu Chennai Hypermarket.
            </p>
          </div>
          <div className="metric">
            <p>RFID tags decoded per second at Bengaluru International Airport</p>
            <Counter value={100} suffix="+" />
          </div>
          <div className="metric accent">
            <p>Share of manual accounting and payroll work automated in EAMS</p>
            <span className="estimate">
              ≈<Counter value={60} suffix="%" />
            </span>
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
