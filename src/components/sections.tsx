import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, CircleCheck, CodeXml, Hand, MoveDown } from "lucide-react";
import { posts, profile, projects, services, capabilities, type Story } from "@/content";
import { SignInArtwork } from "./published-package";
import { CapabilitySequence, Counter, IntroTrack, StackCard } from "./interaction";
import { Inquiry } from "./contact";

const newTab = { target: "_blank", rel: "noopener noreferrer" } as const;

function CuriosityCard() {
  return (
    <div className="curiosity-card">
      <CodeXml aria-hidden strokeWidth={1.8} />
      <strong>
        He is
        <br />
        <span>curious</span>.
      </strong>
    </div>
  );
}

export function Portrait({ flip = false }: { flip?: boolean }) {
  return (
    <div className="portrait">
      <Image
        className="front"
        src="/images/arshad-portrait.webp"
        preload={flip}
        sizes="(max-width:809px) 200px, 340px"
        fill
        alt={`Portrait of ${profile.name}`}
      />
      {flip && <CuriosityCard />}
      <a className="hello" href="#contact" aria-label="Say hello">
        <span aria-hidden>Hi!</span>
        <Hand strokeWidth={1.8} aria-hidden />
      </a>
    </div>
  );
}

export function More({ href, children }: { href: string; children: React.ReactNode }) {
  const external = /^https?:\/\//i.test(href);
  return (
    <Link className="pill" href={href} {...(external ? newTab : {})}>
      {children}
      <ArrowUpRight size={19} />
    </Link>
  );
}

export function Lead({
  title,
  text,
  main = false,
}: {
  title: React.ReactNode;
  text?: string;
  main?: boolean;
}) {
  const Heading = main ? "h1" : "h2";
  return (
    <div className="lead">
      <Heading>{title}</Heading>
      {text && <p>{text}</p>}
    </div>
  );
}

export function Services() {
  return (
    <CapabilitySequence rows={capabilities}>
      <Lead
        title="What I build"
        text="I build software end to end, from understanding the problem to shipping a solution people can use."
      />
    </CapabilitySequence>
  );
}

function AboutChapter() {
  return (
    <section className="chapter frame" id="about">
      <div>
        <div className="lead">
          <h2>About me</h2>
          <p>{profile.bio}</p>
          <p>{profile.stack}</p>
        </div>
        <div className="stats">
          <div>
            <Counter value={2} />
            Years of experience
          </div>
          <div>
            <Counter value={50} suffix="+" />
            Projects worked on
          </div>
          <div>
            <Counter value={1} />
            Published plugin
          </div>
        </div>
        <Socials />
        <div className="actions">
          <More href="/about">My experience</More>
          <a className="pill" href="/mohammed-arshad-kk-resume.pdf" target="_blank" rel="noreferrer">
            View résumé <ArrowUpRight size={19} />
          </a>
        </div>
      </div>
    </section>
  );
}

export function Intro() {
  return (
    <IntroTrack
      portrait={<Portrait flip />}
      services={
        <div className="frame" id="services" tabIndex={-1}>
          <CuriosityCard />
          <Services />
        </div>
      }
      about={<AboutChapter />}
    >
      <section className="hero frame" aria-label="Introduction">
        <h1>
          <span className="left">
            <small>{profile.name}</small> Software
          </span>{" "}
          <span className="right">Engineer</span>
        </h1>
        <p>{profile.intro}</p>
        <a href="#services" className="explore">
          <MoveDown size={19} strokeWidth={1.5} /> Scroll to explore
        </a>
      </section>
    </IntroTrack>
  );
}

function Socials() {
  return (
    <div className="socials">
      <a href={profile.leetcode} {...newTab}>
        LeetCode <ArrowUpRight size={15} />
      </a>
      <a href={profile.github} {...newTab}>
        GitHub <ArrowUpRight size={15} />
      </a>
      <a href={profile.linkedin} {...newTab}>
        LinkedIn <ArrowUpRight size={15} />
      </a>
    </div>
  );
}

function StoryTitle({ item }: { item: Story }) {
  if (!item.icon) return item.title;
  return (
    <span className="branded-title">
      <Image src={item.icon} alt="" width={96} height={96} unoptimized />
      {item.title}
    </span>
  );
}

function ProjectSummary({ item }: { item: Story }) {
  return (
    <>
      <p>{item.summary}</p>
      {item.features && (
        <ul className="project-features">
          {item.features.map((feature) => (
            <li key={feature}>
              <CircleCheck size={17} aria-hidden />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

export function Featured({ index = false }: { index?: boolean }) {
  return (
    <section className="frame block" id={index ? undefined : "projects"} tabIndex={-1}>
      <Lead
        title="Featured projects"
        main={index}
        text="From speeding up an online store to tracking airport trolleys, these projects bring together my backend, mobile and hardware work."
      />
      <div className="stack">
        {projects.slice(0, 4).map((item, i) => (
          <StackCard index={i} key={item.slug} last={i === 3}>
            <Link
              href={`/projects/${item.slug}`}
              className="project"
              data-image={item.image}
              data-features={item.features ? true : undefined}
            >
              <div className="art">
                <Image
                  src={`/images/${item.image}.webp`}
                  alt={item.alt}
                  loading={index && i === 0 ? "eager" : "lazy"}
                  fill
                  sizes="(min-width:1200px) 1120px, 95vw"
                />
                <div className="overlay">
                  <span className="tag">{item.category}</span>
                  <h3>
                    <StoryTitle item={item} />
                  </h3>
                  <ProjectSummary item={item} />
                </div>
                <ArrowUpRight className="open-arrow" />
              </div>
              <div className="caption">
                <ProjectSummary item={item} />
              </div>
            </Link>
          </StackCard>
        ))}
      </div>
      {!index && <More href="/projects">Browse all projects</More>}
    </section>
  );
}

type Group = "projects" | "blogs";

export function Cards({
  entries,
  group,
  featured = false,
}: {
  entries: Story[];
  group: Group;
  featured?: boolean;
}) {
  return (
    <div className="cards">
      {entries.map((item) => (
        <Link key={item.slug} href={`/${group}/${item.slug}`} className="tile">
          <div className="thumbnail" data-image={item.image}>
            <Image
              src={`/images/${item.image}.webp`}
              alt={item.alt}
              fill
              loading={featured ? "eager" : "lazy"}
              sizes={
                featured
                  ? "(min-width: 1200px) 1120px, 95vw"
                  : "(max-width: 809px) 95vw, (min-width: 1200px) 540px, 46vw"
              }
            />
          </div>
          <span className="tag">{item.category}</span>
          <h3>
            <StoryTitle item={item} /> <ArrowUpRight size={24} />
          </h3>
          <p>{item.summary}</p>
        </Link>
      ))}
    </div>
  );
}

export function Journal() {
  return (
    <section className="frame block">
      <Lead
        title="Engineering notes"
        text="How I tackled slow queries, repeated RFID reads and bank reconciliation."
      />
      <Cards group="blogs" entries={posts.slice(0, 2)} />
      <More href="/blogs">Browse all notes</More>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="frame block contact" tabIndex={-1}>
      <Portrait />
      <div>
        <Lead title="Get in touch" text={profile.name + " · " + profile.title} />
        <Inquiry services={services.map(([label]) => label)} />
        <div className="direct">
          <a className="email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="email" href={`tel:${profile.phone.replaceAll(" ", "")}`}>
            {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="frame">
        <div>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <Socials />
          <a href="#top">
            Back to top <ArrowUp size={17} />
          </a>
        </div>
        <small>© 2026 {profile.name}</small>
      </div>
    </footer>
  );
}

export function StoryPage({ entry, group }: { entry: Story; group: Group }) {
  const label = group === "projects" ? "projects" : "notes";
  const related = (group === "projects" ? projects : posts).filter((item) => item !== entry);
  return (
    <>
      <article className="frame block detail">
        <Link href={`/${group}`} className="return">
          ← All {label}
        </Link>
        <div>
          <span className="tag">{entry.category}</span>
          <Lead main title={<StoryTitle item={entry} />} text={entry.summary} />
        </div>
        {entry.tools && (
          <ul className="tools">
            {entry.tools.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        )}
        {entry.image === "msal" ? (
          <SignInArtwork />
        ) : (
          <div className="cover" data-image={entry.image}>
            <Image
              src={`/images/${entry.image}.webp`}
              fill
              sizes="(min-width: 1100px) 1000px, 95vw"
              preload
              alt={entry.alt}
            />
          </div>
        )}
        {entry.features && (
          <section>
            <h2>Key features</h2>
            <ul className="project-features detail-features">
              {entry.features.map((feature) => (
                <li key={feature}>
                  <CircleCheck size={17} aria-hidden />
                  {feature}
                </li>
              ))}
            </ul>
          </section>
        )}
        {entry.sections.map(([title, body]) => (
          <section key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </section>
        ))}
        {entry.links && (
          <div className="actions">
            {entry.links.map(([label, href]) => (
              <More key={href} href={href}>
                {label}
              </More>
            ))}
          </div>
        )}
      </article>
      <section className="frame block related">
        <Lead title={group === "projects" ? "More projects" : "More to read"} />
        <Cards group={group} entries={related.slice(0, 2)} />
        <More href={`/${group}`}>All {label}</More>
      </section>
    </>
  );
}
