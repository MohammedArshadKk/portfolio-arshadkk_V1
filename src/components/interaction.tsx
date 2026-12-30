"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type Lenis from "lenis";

export function ScrollEngine() {
  const path = usePathname();
  useEffect(() => {
    const preference = matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)");
    let engine: Lenis | undefined;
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
      const target = document.getElementById(a.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (location.hash !== a.hash) history.pushState(null, "", a.hash);
      target.focus({ preventScroll: true });
      if (engine) engine.scrollTo(target, { duration: 1.15 });
      else
        target.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
        });
    }
    sync();
    preference.addEventListener("change", sync);
    document.addEventListener("click", onClick);
    return () => {
      disposed = true;
      engine?.destroy();
      preference.removeEventListener("change", sync);
      document.removeEventListener("click", onClick);
    };
  }, [path]);
  return null;
}

const links = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/blogs", "Notes"],
];

export function Navigation() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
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
          <Link
            key={href}
            href={href}
            aria-current={path === href || path.startsWith(href + "/") ? "page" : undefined}
          >
            <span data-copy={label}>{label}</span>
          </Link>
        ))}
        <a href={path === "/" || path === "/about" ? "#contact" : "/#contact"} className="contact-link">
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
  about,
}: {
  children: ReactNode;
  portrait: ReactNode;
  about: ReactNode;
}) {
  const track = useRef<HTMLDivElement>(null);
  // The measured track ends at the top of About, independently of its content height.
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end start"] });
  const progress = useSpring(scrollYProgress, spring);
  const stops = [0, 0.5, 0.9];
  const x = useTransform(progress, stops, ["0%", "100%", "100%"]);
  const rotateY = useTransform(progress, stops, [0, 150, 340]);
  const rotate = useTransform(progress, stops, [0, 10, 5]);
  const scale = useTransform(progress, stops, [1, 0.9, 1]);
  return (
    <div className="intro">
      <div className="intro-track" ref={track}>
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

export function Biography({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: wrapper, offset: ["start start", "end end"] });
  const progress = useSpring(scrollYProgress, spring);
  const y = useTransform(
    progress,
    [0, 0.13, 0.28, 0.46, 0.6, 0.79, 0.94, 1],
    ["0%", "0%", "-100%", "-100%", "-200%", "-200%", "-300%", "-300%"],
  );
  return (
    <div ref={wrapper} className="frame biography">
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
      <div>{children}</div>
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

export function Accordion({ rows }: { rows: string[][] }) {
  const [active, setActive] = useState(-1);
  return (
    <div className="accordion">
      {rows.map(([title, body], i) => (
        <div key={title} className="row">
          <h3>
            <button aria-expanded={active === i} onClick={() => setActive(active === i ? -1 : i)}>
              <span>{i + 1}.</span>
              {title}
              <ChevronDown size={23} strokeWidth={1.6} />
            </button>
          </h3>
          <div className="answer" aria-hidden={active !== i}>
            <div>
              <p>{body}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
