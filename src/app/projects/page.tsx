import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, LayoutGrid, List } from "lucide-react";
import { PublishedPackage } from "@/components/published-package";
import { projects } from "@/content";
import styles from "./projects.module.css";

export const metadata = {
  title: "Projects",
  description:
    "Eight projects in e-commerce, payroll, team collaboration, parking, airport operations and supply chain tracking, plus an open-source Flutter package.",
};

const number = (value: number) => String(value).padStart(2, "0");

export default function Projects() {
  return (
    <>
      <section className={`frame ${styles.catalog}`} aria-labelledby="project-title">
        <header>
          <h1 id="project-title">
            Projects <sup>({number(projects.length)})</sup>
          </h1>
          <div className={styles.toolbar}>
            <a href="#package">
              Published package <ArrowDown size={17} aria-hidden />
            </a>
            <div className={styles.switcher} role="group" aria-label="Project layout">
              <label>
                <input type="radio" name="layout" value="grid" defaultChecked />
                <LayoutGrid size={17} aria-hidden /> Grid
              </label>
              <label>
                <input type="radio" name="layout" value="list" />
                <List size={19} aria-hidden /> List
              </label>
            </div>
          </div>
        </header>
        <ol className={styles.projects}>
          {projects.map((item, index) => (
            <li key={item.slug}>
              <Link href={`/projects/${item.slug}`} aria-labelledby={`title-${item.slug}`}>
                <div className={styles.art}>
                  <Image
                    fill
                    src={`/images/${item.image}.webp`}
                    alt={item.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    sizes="(max-width: 809px) calc(100vw - 40px), (max-width: 1200px) 46vw, 540px"
                  />
                </div>
                <div className={styles.caption}>
                  <div>
                    <span className={styles.meta}>
                      <span aria-hidden>{number(index + 1)}</span> {item.category}
                    </span>
                    <h2 id={`title-${item.slug}`}>{item.title}</h2>
                  </div>
                  <ArrowUpRight className={styles.arrow} aria-hidden />
                </div>
                <p>{item.summary}</p>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <PublishedPackage />
    </>
  );
}
