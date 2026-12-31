"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Package, ShieldCheck } from "lucide-react";
import { useInView } from "motion/react";
import { plugin } from "@/content";
import styles from "./published-package.module.css";

const install = `flutter pub add ${plugin.title}`;

function InstallCommand() {
  const [message, setMessage] = useState("");
  const command = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(install);
      setMessage("Copied");
    } catch {
      if (command.current) window.getSelection()?.selectAllChildren(command.current);
      setMessage("Select and copy the command");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMessage(""), 2200);
  }

  return (
    <div className={styles.command}>
      <code ref={command}>{install}</code>
      <button
        type="button"
        onClick={copy}
        aria-label="Copy install command"
        title="Copy install command"
      >
        {message === "Copied" ? <Check size={18} /> : <Copy size={17} />}
      </button>
      <span role="status">{message}</span>
    </div>
  );
}

export function SignInArtwork() {
  const art = useRef<HTMLDivElement>(null);
  const visible = useInView(art, { amount: 0.25, once: true });

  return (
    <div className={styles.art} ref={art} data-visible={visible} role="img" aria-label={plugin.alt}>
      <svg className={styles.waves} viewBox="0 0 600 480" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 36 }, (_, i) => (
          <path
            key={i}
            d={`M-10 ${20 + i * 6} C180 ${300 - i * 7} 390 ${-180 + i * 7} 620 ${90 + i * 6}
                M-10 ${290 + i * 6} C190 ${610 - i * 7} 420 ${160 + i * 8} 620 ${310 + i * 6}`}
          />
        ))}
      </svg>
      <div className={styles.connection}>
        <div className={styles.tile}>
          <Image src="/images/flutter.svg" width={96} height={96} alt="" />
        </div>
        <div className={styles.bridge}>
          <span>
            <ShieldCheck strokeWidth={1.8} />
          </span>
        </div>
        <div className={styles.tile}>
          <Image src="/images/entra-id.svg" width={96} height={96} alt="" />
        </div>
      </div>
    </div>
  );
}

export function PublishedPackage() {
  const [label, url] = plugin.links[0];
  return (
    <section className={`frame ${styles.spotlight}`} id="package" aria-labelledby="package-title">
      <div className={styles.copy}>
        <div className={styles.label}>
          <Package size={18} aria-hidden /> Published package
          <span>{plugin.category}</span>
        </div>
        <h2 id="package-title">
          Microsoft sign-in
          <br />
          for Flutter
        </h2>
        <p>{plugin.summary}</p>
        <InstallCommand />
        <div className={styles.links}>
          <a href={url} target="_blank" rel="noopener noreferrer" className="pill filled">
            {label} <ArrowUpRight size={19} aria-hidden />
          </a>
          <Link href={`/projects/${plugin.slug}`} className="pill">
            Package details <ArrowUpRight size={19} aria-hidden />
          </Link>
        </div>
      </div>
      <SignInArtwork />
    </section>
  );
}
