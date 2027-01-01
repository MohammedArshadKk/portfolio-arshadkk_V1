"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Children, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, CircleCheck, Menu, Moon, Sun, X } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type Lenis from "lenis";

let anchorScrollUntil = 0;
let engine: Lenis | undefined;

// Keep the root scroll engine in sync when a section moves to a discrete position.
export function scrollImmediately(top: number) {
  anchorScrollUntil = 0;
  if (engine) {
    engine.reset();
    engine.scrollTo(top, { immediate: true });
  } else {
    window.scrollTo({ top, behavior: "instant" });
  }
}

function lockScrollSpy(ms = 1300) {
  anchorScrollUntil = Date.now() + ms;
}

export function ScrollEngine() {
  const path = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let disposed = false;
    async function sync() {
      engine?.destroy();
      engine = undefined;
      if (!preference.matches) return;
      const { default: Lenis } = await import("lenis");
      if (!disposed && preference.matches && !engine) {
        engine = new Lenis({ autoRaf: true, duration: 1, smoothWheel: true, syncTouch: false });
      }
    }
    function unlock() {
      anchorScrollUntil = 0;
    }
    function onClick(event: MouseEvent) {
      if (
        event.defaultPrevented ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      )
        return;
      const a = event.target.closest("a");
      if (!a || a.origin !== location.origin || a.pathname !== location.pathname || !a.hash) return;
      const id = a.hash.slice(1);
      const target = document.getElementById(id);
      if (!target) return;
      event.preventDefault();
      const nextUrl = id === "top" ? `${location.pathname}${location.search}` : a.hash;
      if ((location.hash || "") !== (id === "top" ? "" : a.hash)) {
        history.pushState(null, "", nextUrl);
      }
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      lockScrollSpy(reduced ? 150 : 1250);
      window.dispatchEvent(new CustomEvent("section-navigate", { detail: id }));
      target.focus({ preventScroll: true });
      if (engine) engine.scrollTo(target, { duration: 1.15 });
      else target.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    }
    sync();
    preference.addEventListener("change", sync);
    document.addEventListener("click", onClick);
    window.addEventListener("wheel", unlock, { passive: true });
    window.addEventListener("touchstart", unlock, { passive: true });
    return () => {
      disposed = true;
      engine?.destroy();
      engine = undefined;
      preference.removeEventListener("change", sync);
      document.removeEventListener("click", onClick);
      window.removeEventListener("wheel", unlock);
      window.removeEventListener("touchstart", unlock);
    };
  }, [path]);
  return null;
}

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
];

const HOME_SECTIONS: readonly string[] = ["about", "package", "projects", "skills", "contact"];
const ABOUT_SECTIONS: readonly string[] = ["contact"];

export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const [scrollState, setScrollState] = useState({ path: "", section: "" });
  const activeSection = scrollState.path === path ? scrollState.section : "";
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    let previous = scrollY;
    function scroll() {
      if (Math.abs(scrollY - previous) < 6 && scrollY > 100) return;
      setCompact(scrollY > 140 && scrollY > previous);
      previous = scrollY;
    }
    function away(event: PointerEvent) {
      if (!nav.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  useEffect(() => {
    if (path !== "/" && path !== "/about") return;
    const sectionIds = path === "/" ? HOME_SECTIONS : ABOUT_SECTIONS;
    let raf = 0;
    let urlTimer: ReturnType<typeof setTimeout> | undefined;
    let hasScrolled = false;

    function detectSection() {
      const triggerY = Math.min(window.innerHeight * 0.35, 300);
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        const contact = document.getElementById("contact");
        if (contact) current = "contact";
      }
      return current;
    }

    function syncUrl(section: string) {
      if (path !== "/") return;
      const targetHash = section ? `#${section}` : "";
      if (location.hash === targetHash) return;
      const nextUrl = `${location.pathname}${location.search}${targetHash}`;
      try {
        history.replaceState(null, "", nextUrl);
      } catch {}
    }

    function update(allowUrlUpdate: boolean) {
      if (Date.now() < anchorScrollUntil) return;
      const current = detectSection();
      setScrollState((prev) =>
        prev.path === path && prev.section === current ? prev : { path, section: current },
      );
      if (allowUrlUpdate && path === "/") {
        clearTimeout(urlTimer);
        urlTimer = setTimeout(() => {
          if (Date.now() >= anchorScrollUntil) syncUrl(current);
        }, 120);
      }
    }

    function onScroll() {
      hasScrolled = true;
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        update(hasScrolled);
      });
    }

    function onSectionNavigate(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      clearTimeout(urlTimer);
      const section = id === "top" || id === "services" ? "" : id;
      setScrollState({ path, section });
    }

    function onHashChange() {
      const id = location.hash.slice(1);
      if (sectionIds.includes(id)) {
        setScrollState({ path, section: id });
      } else if (!id || id === "top" || id === "services") {
        setScrollState({ path, section: "" });
      }
    }

    // Respect initial deep-link hash without overwriting it before the user scrolls.
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (location.hash) onHashChange();
      else update(false);
    });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", onHashChange);
    window.addEventListener("section-navigate", onSectionNavigate);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      clearTimeout(urlTimer);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("hashchange", onHashChange);
      window.removeEventListener("section-navigate", onSectionNavigate);
    };
  }, [path]);

  function getAriaCurrent(href: string): "page" | "location" | undefined {
    if (path === "/") {
      if (activeSection === "about") return href === "/about" ? "location" : undefined;
      if (activeSection === "package" || activeSection === "projects") {
        return href === "/projects" ? "location" : undefined;
      }
      if (activeSection === "contact") return undefined;
      return href === "/" ? "page" : undefined;
    }
    if (path === "/about" && activeSection === "contact") return undefined;
    return path === href || (href !== "/" && path.startsWith(href + "/")) ? "page" : undefined;
  }

  return (
    <nav
      ref={nav}
      aria-label="Main"
      className={`nav ${compact ? "compact" : ""} ${open ? "expanded" : ""}`}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="nav-bar">
        <a href={path === "/" ? "#top" : "/"} aria-label="Home" onClick={() => setOpen(false)}>
          <Image
            loading="eager"
            className="avatar"
            src="/images/arshad-portrait.webp"
            width={40}
            height={40}
            alt=""
          />
        </a>
        <a
          className="status"
          href={path === "/" || path === "/about" ? "#contact" : "/#contact"}
          onClick={() => setOpen(false)}
        >
          Get in touch <i />
        </a>
        <button
          ref={toggle}
          className="toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="links"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      <div id="links" className="links" onClick={() => setOpen(false)}>
        {links.map(([href, label]) => (
          <Link key={href} href={href} aria-current={getAriaCurrent(href)}>
            <span data-copy={label}>{label}</span>
          </Link>
        ))}
        <a
          href={path === "/" || path === "/about" ? "#contact" : "/#contact"}
          className="contact-link"
          aria-current={
            (path === "/" || path === "/about") && activeSection === "contact"
              ? "location"
              : undefined
          }
        >
          Contact <ArrowUpRight size={16} />
        </a>
      </div>
    </nav>
  );
}

export function ThemeToggle() {
  return (
    <button
      aria-label="Switch color theme"
      className="theme"
      onClick={() => {
        const root = document.documentElement;
        root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
        try {
          localStorage.setItem("theme", root.dataset.theme);
        } catch {}
      }}
    >
      <Sun size={16} />
      <Moon size={15} />
    </button>
  );
}

const spring = { stiffness: 500, damping: 60, mass: 1 };

export function IntroTrack({
  children,
  portrait,
  services,
  about,
}: {
  children: ReactNode;
  portrait: ReactNode;
  services: ReactNode;
  about: ReactNode;
}) {
  // Hold the back of the card through all five steps, regardless of their scroll distance.
  const chapter = useRef<HTMLDivElement>(null);
  const enter = useScroll({ target: chapter, offset: ["start end", "start start"] });
  const leave = useScroll({ target: chapter, offset: ["end end", "end start"] });
  const turns = useTransform(() => (enter.scrollYProgress.get() + leave.scrollYProgress.get()) / 2);
  const progress = useSpring(turns, spring);
  const stops = [0, 0.5, 0.9];
  const x = useTransform(progress, stops, ["0%", "100%", "100%"]);
  const rotateY = useTransform(progress, stops, [0, 150, 340]);
  const rotate = useTransform(progress, stops, [0, 10, 5]);
  const scale = useTransform(progress, stops, [1, 0.9, 1]);
  return (
    <div className="intro">
      <div className="intro-track">
        <div className="portrait-rail">
          <div className="stage">
            <motion.div
              className="card-motion"
              style={{ x, rotateY, rotate, scale, transformPerspective: 1200 }}
            >
              {portrait}
            </motion.div>
          </div>
        </div>
        {children}
        <div ref={chapter}>{services}</div>
      </div>
      {about}
    </div>
  );
}

export function StackCard({
  children,
  index,
  last,
}: {
  children: ReactNode;
  index: number;
  last: boolean;
}) {
  const slot = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: slot, offset: ["start 80px", "end 80px"] });
  const progress = useSpring(scrollYProgress, spring);
  const scale = useTransform(progress, [0, 1], [1, 0.8]);
  // Measure a sibling in the same grid cell. The sticky card itself stops moving at 80px.
  const cell = { gridColumn: 1, gridRow: index + 1 };
  return (
    <>
      <div ref={slot} style={cell} aria-hidden className="stack-measure" />
      <div style={cell} className="stack-slot">
        <motion.div className="stack-transform" style={{ scale: last ? 1 : scale }}>
          {children}
        </motion.div>
      </div>
    </>
  );
}

function useChapterEntry() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "start 25%"] });
  return { ref, progress: scrollYProgress };
}

export function Biography({ children }: { children: ReactNode }) {
  const experience = useChapterEntry();
  const services = useChapterEntry();
  const education = useChapterEntry();
  const refs = [null, experience.ref, services.ref, education.ref];
  const chapter = useTransform(
    () => experience.progress.get() + services.progress.get() + education.progress.get(),
  );
  const progress = useSpring(chapter, spring);
  const y = useTransform(progress, (value) => `${-100 * value}%`);
  return (
    <div className="frame biography">
      <aside aria-hidden>
        <div className="bio-window">
          <motion.div className="bio-strip" style={{ y }}>
            {["arshad-portrait", "parking", "airport", "notes"].map((image, i) => (
              <div key={image}>
                <Image
                  fill
                  sizes="340px"
                  src={`/images/${image}.webp`}
                  alt=""
                  loading={i === 0 ? "eager" : "lazy"}
                />
              </div>
            ))}
          </motion.div>
        </div>
      </aside>
      <div>
        {Children.map(children, (child, index) => (
          <div ref={refs[index]}>{child}</div>
        ))}
      </div>
    </div>
  );
}

export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  useEffect(() => {
    const el = ref.current;
    if (!visible || !el || reduced) return;
    const control = animate(0, value, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (v) => {
        el.textContent = v.toFixed(Number.isInteger(value) ? 0 : 1);
      },
    });
    return () => {
      control.stop();
      el.textContent = String(value);
    };
  }, [value, visible, reduced]);
  return (
    <strong>
      <span ref={ref}>{value}</span>
      {suffix}
    </strong>
  );
}

export function CapabilitySequence({ rows, children }: { rows: string[][]; children: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number>();
  const entered = useInView(stage, { once: true, amount: 0.3 });
  const step = useRef(0);
  const selectionY = useRef<number | null>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });

  useEffect(() => {
    const section = track.current!;
    const panel = stage.current!;
    const lists = Array.from(panel.querySelectorAll("ul"));
    const headings = Array.from(panel.querySelectorAll("h3"));
    // Reserve the tallest checklist, so wrapping and changing rows never move the scroll boundary.
    function measure() {
      const height = Math.max(...lists.map((list) => list.offsetHeight));
      const headers = headings.reduce((sum, heading) => sum + heading.getBoundingClientRect().height + 1, 0);
      panel.style.setProperty("--list-height", `${height}px`);
      panel.style.setProperty("--accordion-height", `${headers + height}px`);
      section.toggleAttribute("data-static", panel.offsetHeight > window.innerHeight + 1);
    }
    const observer = new ResizeObserver(measure);
    [...lists, ...headings].forEach((element) => observer.observe(element));
    observer.observe(panel);
    window.addEventListener("resize", measure);
    measure();
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    // A focus scroll can be delivered a frame after a click. Keep the explicit selection.
    const manual = selectionY.current === window.scrollY;
    selectionY.current = null;
    // The first row is already open on arrival. Switch halfway to each following row.
    const next = Math.round(progress * (rows.length - 1));
    if (next === step.current) return;
    if (!track.current || !stage.current || track.current.offsetHeight <= stage.current.offsetHeight) return;
    step.current = next;
    if (!manual) setActive(next);
  });

  return (
    <section className="capability-track" ref={track}>
      <div className="capability-stage" ref={stage}>
        {children}
        <AccordionRows
          rows={rows}
          active={active ?? (entered ? 0 : -1)}
          onChange={(index) => {
            selectionY.current = window.scrollY;
            setActive(index);
          }}
          checklist
        />
      </div>
    </section>
  );
}

export function Accordion({ rows }: { rows: string[][] }) {
  const [active, setActive] = useState(-1);
  return <AccordionRows rows={rows} active={active} onChange={setActive} />;
}

function AccordionRows({
  rows,
  active,
  onChange,
  checklist = false,
}: {
  rows: string[][];
  active: number;
  onChange: (index: number) => void;
  checklist?: boolean;
}) {
  const id = useId();
  return (
    <div className="accordion">
      {rows.map(([title, ...items], index) => {
        const expanded = index === active;
        const panelId = `${id}-panel-${index}`;
        return (
          <div key={title} className="row">
            <h3>
              <button
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => onChange(expanded ? -1 : index)}
              >
                <span>{index + 1}.</span>
                {title}
                <ChevronDown size={23} strokeWidth={1.6} aria-hidden />
              </button>
            </h3>
            <div className="answer" id={panelId} aria-hidden={!expanded}>
              <div>
                {checklist ? (
                  <div className="checklist">
                    <ul>
                      {items.map((item) => (
                        <li key={item}>
                          <CircleCheck size={18} strokeWidth={1.6} aria-hidden />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p>{items[0]}</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
