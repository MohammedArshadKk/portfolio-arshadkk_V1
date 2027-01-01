"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  CircleCheck,
  Layers,
  LayoutGrid,
  List,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import type { Story } from "@/content";
import styles from "./projects.module.css";

type FilterId = "all" | "fullstack" | "backend" | "hardware";
type ViewMode = "grid" | "index";

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Web & Mobile" },
  { id: "backend", label: "Backend & IoT" },
  { id: "hardware", label: "Flutter & Hardware" },
];

const PROJECT_CATEGORY: Record<string, Exclude<FilterId, "all">> = {
  eams: "fullstack",
  protm: "fullstack",
  mattermost: "fullstack",
  "valet-parking": "fullstack",
  "smart-parking": "backend",
  "rfid-parking": "backend",
  "trolley-inventory": "hardware",
  "hub-and-spoke": "hardware",
};

const pad = (value: number) => String(value).padStart(2, "0");
const EASE = [0.22, 0.75, 0.2, 1] as const;

function Title({ item }: { item: Story }) {
  if (!item.icon) return item.title;
  return (
    <span className={styles.branded}>
      <Image src={item.icon} alt="" width={40} height={40} unoptimized />
      {item.title}
    </span>
  );
}

function ToolRow({ tools, limit = 3 }: { tools?: string[]; limit?: number }) {
  if (!tools?.length) return null;
  const visible = tools.slice(0, limit);
  const rest = tools.length - visible.length;
  return (
    <ul className={styles.tools} aria-label="Technologies used">
      {visible.map((tool) => (
        <li key={tool}>{tool}</li>
      ))}
      {rest > 0 && <li className={styles.more}>+{rest}</li>}
    </ul>
  );
}

export function ProjectsArchive({ projects }: { projects: Story[] }) {
  const [filter, setFilter] = useState<FilterId>("all");
  const [view, setView] = useState<ViewMode>("grid");
  const reduced = useReducedMotion();

  const indexed = useMemo(
    () =>
      projects.map((item, idx) => ({
        item,
        index: pad(idx + 1),
        group: PROJECT_CATEGORY[item.slug] ?? "fullstack",
      })),
    [projects],
  );

  const counts = useMemo(() => {
    const map: Record<FilterId, number> = {
      all: indexed.length,
      fullstack: 0,
      backend: 0,
      hardware: 0,
    };
    for (const entry of indexed) map[entry.group] += 1;
    return map;
  }, [indexed]);

  const filtered = useMemo(
    () => (filter === "all" ? indexed : indexed.filter((entry) => entry.group === filter)),
    [filter, indexed],
  );

  const showSpotlight = view === "grid" && filter === "all" && filtered.length > 0;
  const spotlight = showSpotlight ? filtered[0] : null;
  const cards = showSpotlight ? filtered.slice(1) : filtered;

  const enter = reduced
    ? { initial: false, animate: { opacity: 1 } }
    : {
        initial: { opacity: 0, y: 18 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, scale: 0.98 },
        transition: { duration: 0.35, ease: EASE },
      };

  return (
    <section className={`frame ${styles.archive}`} aria-labelledby="projects-heading">
      <motion.header
        className={styles.hero}
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <div className={styles.heroCopy}>
          <div className={styles.eyebrow}>
            <Layers size={17} aria-hidden />
            Selected work
            <span>{projects.length} shipped projects</span>
          </div>
          <h1 id="projects-heading">Projects</h1>
          <p>
            End-to-end products spanning backend APIs, cross-platform mobile and desktop apps,
            real-time messaging, and industrial hardware integrations.
          </p>
        </div>
        <a href="#package" className={styles.jump}>
          Published package
          <ArrowDown size={17} aria-hidden />
        </a>
      </motion.header>

      <div className={styles.controls}>
        <div className={styles.filters} role="tablist" aria-label="Filter projects by category">
          {FILTERS.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={active ? styles.filterActive : styles.filter}
                onClick={() => setFilter(tab.id)}
              >
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : "project-filter-pill"}
                    className={styles.filterPill}
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    aria-hidden
                  />
                )}
                <span className={styles.filterLabel}>
                  {tab.label}
                  <span className={styles.count}>{counts[tab.id]}</span>
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.viewSwitch} role="group" aria-label="Project layout">
          {(
            [
              ["grid", "Grid", LayoutGrid],
              ["index", "Index", List],
            ] as const
          ).map(([id, label, Icon]) => {
            const active = view === id;
            return (
              <button
                key={id}
                type="button"
                aria-pressed={active}
                aria-label={`${label} view`}
                className={active ? styles.viewActive : styles.viewBtn}
                onClick={() => setView(id)}
              >
                {active && (
                  <motion.span
                    layoutId={reduced ? undefined : "project-view-pill"}
                    className={styles.viewPill}
                    transition={{ type: "spring", stiffness: 460, damping: 36 }}
                    aria-hidden
                  />
                )}
                <span className={styles.viewLabel}>
                  <Icon size={16} aria-hidden />
                  <span>{label}</span>
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {view === "grid" ? (
          <motion.div
            key={`grid-${filter}`}
            className={styles.gridWrap}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            {spotlight && (
              <motion.article className={styles.spotlight} {...enter}>
                <Link href={`/projects/${spotlight.item.slug}`} className={styles.spotlightLink}>
                  <div className={styles.spotlightMedia}>
                    <Image
                      fill
                      src={`/images/${spotlight.item.image}.webp`}
                      alt={spotlight.item.alt}
                      preload
                      sizes="(max-width: 960px) calc(100vw - 40px), 58vw"
                    />
                    <span className={styles.badge} aria-hidden>
                      {spotlight.index}
                    </span>
                  </div>
                  <div className={styles.spotlightBody}>
                    <div className={styles.metaRow}>
                      <span className={styles.tag}>{spotlight.item.category}</span>
                      <span className={styles.featuredLabel}>Featured</span>
                    </div>
                    <h2>
                      <Title item={spotlight.item} />
                    </h2>
                    <p>{spotlight.item.summary}</p>
                    {spotlight.item.features && (
                      <ul className={styles.features}>
                        {spotlight.item.features.slice(0, 4).map((feature) => (
                          <li key={feature}>
                            <CircleCheck size={16} aria-hidden />
                            {feature}
                          </li>
                        ))}
                      </ul>
                    )}
                    <div className={styles.spotlightFooter}>
                      <ToolRow tools={spotlight.item.tools} limit={4} />
                      <span className={styles.cta}>
                        Case study <ArrowUpRight size={18} aria-hidden />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )}

            <ol className={styles.grid}>
              {cards.map(({ item, index }, i) => (
                <motion.li
                  key={item.slug}
                  className={styles.card}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{ duration: 0.42, delay: Math.min(i * 0.05, 0.2), ease: EASE }}
                >
                  <Link href={`/projects/${item.slug}`} className={styles.cardLink}>
                    <div className={styles.cardMedia} data-image={item.image}>
                      <Image
                        fill
                        src={`/images/${item.image}.webp`}
                        alt={item.alt}
                        loading={!spotlight && i === 0 ? "eager" : "lazy"}
                        sizes="(max-width: 809px) calc(100vw - 40px), (max-width: 1200px) 46vw, 540px"
                      />
                      <span className={styles.badge} aria-hidden>
                        {index}
                      </span>
                    </div>
                    <div className={styles.cardBody}>
                      <div className={styles.cardHead}>
                        <div>
                          <span className={styles.tag}>{item.category}</span>
                          <h2>
                            <Title item={item} />
                          </h2>
                        </div>
                        <span className={styles.arrow} aria-hidden>
                          <ArrowUpRight size={20} />
                        </span>
                      </div>
                      <p>{item.summary}</p>
                      <div className={styles.cardFoot}>
                        <ToolRow tools={item.tools} limit={3} />
                      </div>
                    </div>
                  </Link>
                </motion.li>
              ))}
            </ol>
          </motion.div>
        ) : (
          <motion.ol
            key={`index-${filter}`}
            className={styles.indexList}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease: EASE }}
          >
            {filtered.map(({ item, index }, i) => (
              <motion.li
                key={item.slug}
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.28, delay: Math.min(i * 0.035, 0.2), ease: EASE }}
              >
                <Link href={`/projects/${item.slug}`} className={styles.indexRow}>
                  <span className={styles.indexNum} aria-hidden>
                    {index}
                  </span>
                  <div className={styles.indexThumb} data-image={item.image}>
                    <Image
                      fill
                      src={`/images/${item.image}.webp`}
                      alt={item.alt}
                      sizes="112px"
                    />
                  </div>
                  <div className={styles.indexMain}>
                    <h2>
                      <Title item={item} />
                    </h2>
                    <span className={styles.indexCat}>{item.category}</span>
                  </div>
                  <div className={styles.indexTools}>
                    <ToolRow tools={item.tools} limit={3} />
                  </div>
                  <span className={styles.arrow} aria-hidden>
                    <ArrowUpRight size={19} />
                  </span>
                </Link>
              </motion.li>
            ))}
          </motion.ol>
        )}
      </AnimatePresence>
    </section>
  );
}
