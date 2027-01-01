"use client";

import Image from "next/image";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, CloudUpload, CodeXml, Database, KeyRound,
  MonitorSmartphone, Network, RadioTower, Sparkles,
} from "lucide-react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { skillPages } from "@/content";
import { scrollImmediately } from "./interaction";
import styles from "./skill-showcase.module.css";

const icons = {
  code: CodeXml, devices: MonitorSmartphone, architecture: Network, database: Database,
  radio: RadioTower, cloud: CloudUpload, auth: KeyRound, ai: Sparkles,
};
const logos: Record<string, string> = {
  Dart: "skills/dart",
  "Node.js": "skills/nodejs",
  "Flutter (Android & iOS)": "flutter",
  MongoDB: "skills/mongodb",
  PostgreSQL: "skills/postgresql",
  Redis: "skills/redis",
  "AWS EC2": "skills/amazonwebservices",
  Docker: "skills/docker",
};
const last = skillPages.length - 1;
const wheelPause = 190;
const wheelThreshold = 8;
const swipeThreshold = 22;
const number = (index: number) => String(index + 1).padStart(2, "0");

function Contents({ page, select }: { page: number; select?: (index: number) => void }) {
  return (
    <div className={styles.contents}>
      <h3><BookOpen aria-hidden /> Contents</h3>
      <ol>
        {skillPages.map(({ title }, index) => (
          <li key={title}>
            <button
              type="button"
              aria-current={page === index ? "page" : undefined}
              onClick={() => select?.(index)}
            >
              <span>{title}</span>
              <span className={styles.leader} />
              <span>{number(index)}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SkillPage({ index }: { index: number }) {
  const { title, icon, groups, description } = skillPages[index];
  const Icon = icons[icon];
  return (
    <article className={styles.page}>
      <div className={styles.folio}>
        <Icon size={30} strokeWidth={1.6} aria-hidden />
        <span>{number(index)} / {number(last)}</span>
      </div>
      <h3>{title}</h3>
      <p>{description}</p>
      {groups.map(([label, items]) => (
        <section key={label}>
          <h4>{label}</h4>
          <ul>
            {items.map((name) => (
              <li key={name}>
                {logos[name] && (
                  <Image
                    src={`/images/${logos[name]}.svg`}
                    alt=""
                    width={19}
                    height={19}
                    unoptimized
                  />
                )}
                {name}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </article>
  );
}

export function SkillShowcase() {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const leaf = useRef<HTMLDivElement>(null);
  const momentumUntil = useRef(0);
  // The selected page can move ahead of the sheet currently in flight.
  const [{ page, from, to }, setTurn] = useState({ page: 0, from: 0, to: 0 });
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  function turnTo(next: number) {
    setTurn((state) => {
      if (state.page === next) return state;
      if (reduced) return { page: next, from: next, to: next };
      if (state.from !== state.to) return { ...state, page: next };
      return { page: next, from: state.to, to: next };
    });
  }

  function pinned() {
    return stage.current && getComputedStyle(stage.current).position === "sticky";
  }

  function positionAt(next: number) {
    const section = track.current;
    if (section && pinned()) {
      const start = window.scrollY + section.getBoundingClientRect().top;
      const distance = section.offsetHeight - window.innerHeight;
      scrollImmediately(start + distance * next / last);
    }
  }

  function select(next: number) {
    if (next < 0 || next > last) return;
    momentumUntil.current = 0;
    positionAt(next);
    turnTo(next);
  }

  const turning = to !== from && !reduced;
  useEffect(() => {
    if (from === to) return;
    const sheet = leaf.current;
    const animation = sheet?.getAnimations()[0];
    // Finish the current sheet smoothly, then turn straight to the latest request.
    if (sheet && page !== to) {
      for (const effect of sheet.getAnimations({ subtree: true })) effect.updatePlaybackRate(2.5);
    }
    // A cancelled or disabled CSS animation must also release the next turn.
    let active = true;
    function finish() {
      if (active) setTurn((state) => ({ page: state.page, from: state.to, to: state.page }));
    }
    Promise.resolve(animation?.finished).then(finish, finish);
    return () => { active = false; };
  }, [from, to, page, turning]);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    const index = Math.round(progress * last);
    // A pan that began outside the book can keep moving after the section pins.
    // Hold the entry page until the next distinct gesture or explicit navigation.
    if ((page === 0 || page === last) && performance.now() < momentumUntil.current) {
      if (Math.abs(progress * last - page) > 0.01) positionAt(page);
      return;
    }
    if (index !== page && pinned()) turnTo(index);
  });

  const step = useEffectEvent((delta: number, threshold: number) => {
    const section = track.current;
    if (!section || !pinned()) return false;
    const bounds = section.getBoundingClientRect();
    if (bounds.top > 1 || bounds.bottom < window.innerHeight - 1) return false;

    const next = page + Math.sign(delta);
    // Let the browser scroll out of the book at either end.
    if (next < 0 || next > last) return false;
    if (Math.abs(delta) < threshold) return "pending";
    select(next);
    return "consumed";
  });

  useEffect(() => {
    const section = track.current;
    if (!section) return;
    let previous = 0;
    let previousSpeed = 0;
    let peak = 0;
    let lastStep = 0;
    let travel = 0;
    let consumed = false;
    let start: Touch | undefined;
    let swiped = false;

    function momentum(event: WheelEvent | TouchEvent) {
      // A handled swipe already moved the book to its destination.
      if (event.type === "touchmove" && event.defaultPrevented) return;
      momentumUntil.current = performance.now() + 1000;
    }
    function clearMomentum() {
      momentumUntil.current = 0;
    }

    function wheel(event: WheelEvent) {
      if (
        !event.cancelable || event.ctrlKey || event.shiftKey ||
        Math.abs(event.deltaX) >= Math.abs(event.deltaY)
      ) return;
      const now = event.timeStamp;
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? window.innerHeight : 1;
      const delta = event.deltaY * unit;
      const speed = Math.abs(delta);
      // Fresh pushes can start while a trackpad is still sending its fading tail.
      const renewed =
        previousSpeed < peak * 0.4 && speed >= previousSpeed * 1.8 &&
        speed >= wheelThreshold && now - lastStep > wheelPause;
      // A continuously rolling mouse wheel may never pause between notches.
      const sustained = now - lastStep > 650 && speed >= Math.max(wheelThreshold, peak * 0.8);
      if (now - previous > wheelPause || travel * delta < 0 || (consumed && (renewed || sustained))) {
        travel = 0;
        peak = 0;
        consumed = false;
      }
      previous = now;
      previousSpeed = speed;
      peak = Math.max(peak, speed);
      travel += delta;
      const action = consumed ? "consumed" : step(travel, wheelThreshold);
      if (action) {
        if (!consumed && action === "consumed") lastStep = now;
        consumed = action === "consumed";
        event.preventDefault();
        event.stopPropagation();
      }
    }

    function touchStart(event: TouchEvent) {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
      swiped = false;
    }

    function touchMove(event: TouchEvent) {
      if (!start || !event.cancelable || event.touches.length !== 1) return;
      const touch = event.touches[0];
      const dy = start.clientY - touch.clientY;
      if (Math.abs(dy) <= Math.abs(start.clientX - touch.clientX)) return;
      const action = swiped ? "consumed" : step(dy, swipeThreshold);
      if (action) {
        swiped = action === "consumed";
        event.preventDefault();
      }
    }

    window.addEventListener("wheel", momentum, { passive: true });
    window.addEventListener("touchmove", momentum, { passive: true });
    window.addEventListener("pointerdown", clearMomentum);
    window.addEventListener("keydown", clearMomentum);
    section.addEventListener("wheel", wheel, { passive: false });
    section.addEventListener("touchstart", touchStart, { passive: true });
    section.addEventListener("touchmove", touchMove, { passive: false });
    return () => {
      window.removeEventListener("wheel", momentum);
      window.removeEventListener("touchmove", momentum);
      window.removeEventListener("pointerdown", clearMomentum);
      window.removeEventListener("keydown", clearMomentum);
      section.removeEventListener("wheel", wheel);
      section.removeEventListener("touchstart", touchStart);
      section.removeEventListener("touchmove", touchMove);
    };
  }, []);

  // The higher-numbered page stays flat beneath the moving sheet in both directions.
  const flat = turning ? Math.max(from, to) : page;
  return (
    <section
      ref={track}
      id="skills"
      aria-labelledby="skill-heading"
      className={styles.track}
      tabIndex={-1}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLSelectElement) return;
        if (event.key === "ArrowLeft") select(page - 1);
        if (event.key === "ArrowRight") select(page + 1);
      }}
    >
      <div ref={stage} className={`frame ${styles.stage}`}>
        <header className={styles.heading}>
          <h2 id="skill-heading">Technical skills</h2>
          <div className={styles.controls}>
            <button aria-label="Previous skill page" disabled={page === 0} onClick={() => select(page - 1)}>
              <ArrowLeft aria-hidden />
            </button>
            <button aria-label="Next skill page" disabled={page === last} onClick={() => select(page + 1)}>
              <ArrowRight aria-hidden />
            </button>
          </div>
        </header>
        <select
          className={styles.picker}
          aria-label="Choose skill page"
          value={page}
          onChange={(event) => select(Number(event.target.value))}
        >
          {skillPages.map(({ title }, index) => (
            <option key={title} value={index}>{number(index)} · {title}</option>
          ))}
        </select>
        <div className={styles.book}>
          <Contents page={page} select={select} />
          <div className={styles.pages}>
            {skillPages.map(({ icon }, index) => (
              <div key={icon} data-current={index === flat}>
                <SkillPage index={index} />
              </div>
            ))}
          </div>
          {turning && (
            <div
              key={to}
              ref={leaf}
              className={styles.leaf}
              data-backwards={to < from}
              aria-hidden
              inert
            >
              <SkillPage index={Math.min(from, to)} />
              <Contents page={flat} />
            </div>
          )}
        </div>
        <span className={styles.announcement} aria-live="polite" aria-atomic="true">
          {skillPages[page].title}, page {page + 1} of {skillPages.length}
        </span>
      </div>
    </section>
  );
}
