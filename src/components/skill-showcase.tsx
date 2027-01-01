"use client";

import Image from "next/image";
import { useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { skillRows, skills } from "@/content";
import styles from "./skill-showcase.module.css";

function SkillRow({
  row,
  progress,
  fromLeft,
}: {
  row: (typeof skillRows)[number];
  progress: MotionValue<number>;
  fromLeft: boolean;
}) {
  // The row enters as the heading scrolls into view. Once pinned, only travel
  // the overflow distance (row width minus the visible container width).
  const enter = useTransform(progress, [0, 0.3], [1, 0], { ease: (t) => 1 - (1 - t) ** 2 });
  const pan = useTransform(progress, [0.39, 0.97], [0, 1]);
  const x = useTransform(() => {
    const offset = fromLeft ? 1 - pan.get() : pan.get();
    const entry = enter.get() * (fromLeft ? -1 : 1);
    return `calc(${(offset + entry) * 100}cqw - ${offset * 100}%)`;
  });

  return (
    <motion.ul className={styles.row} style={{ x }}>
      {row.map(([name, icon, description]) => (
        <li key={icon}>
          <Image
            src={icon === "flutter" ? "/images/flutter.svg" : `/images/skills/${icon}.svg`}
            width={44}
            height={44}
            loading="eager"
            alt=""
            unoptimized
          />
          <h3>{name}</h3>
          <p>{description}</p>
        </li>
      ))}
    </motion.ul>
  );
}

export function SkillShowcase() {
  const track = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 65%", "end end"] });

  return (
    <section ref={track} id="skills" className={styles.track} aria-labelledby="skill-heading" tabIndex={-1}>
      <div className={styles.stage}>
        <header className={`frame ${styles.heading}`}>
          <h2 id="skill-heading">Technical skills</h2>
          <button
            type="button"
            className="pill"
            aria-haspopup="dialog"
            onClick={() => dialog.current?.showModal()}
          >
            All skills <ArrowUpRight size={18} aria-hidden />
          </button>
        </header>
        <div className={styles.rows}>
          <SkillRow row={skillRows[0]} progress={scrollYProgress} fromLeft />
          <SkillRow row={skillRows[1]} progress={scrollYProgress} fromLeft={false} />
        </div>
      </div>
      <dialog
        ref={dialog}
        className={styles.details}
        aria-labelledby="all-skills"
        data-lenis-prevent
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div>
          <header>
            <h3 id="all-skills">All technical skills</h3>
            <button type="button" aria-label="Close skills" onClick={() => dialog.current?.close()}>
              <X size={22} aria-hidden />
            </button>
          </header>
          {skills.map(([name, text]) => (
            <section key={name}>
              <h4>{name}</h4>
              <p>{text}</p>
            </section>
          ))}
        </div>
      </dialog>
    </section>
  );
}
