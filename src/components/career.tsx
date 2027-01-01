import { ArrowUpRight, BriefcaseBusiness, GraduationCap } from "lucide-react";
import { education, job, profile } from "@/content";
import styles from "./career.module.css";

export function Career() {
  return (
    <div className={`frame ${styles.career}`}>
      <section id="experience" aria-labelledby="experience-title" tabIndex={-1}>
        <header>
          <h2 id="experience-title">Experience</h2>
          <div className={styles.period}>
            <BriefcaseBusiness size={19} aria-hidden /> {job.period}
          </div>
          <h3>{job.title}</h3>
          <p className={styles.company}>{job.company}</p>
          <p>{job.focus}</p>
          <a className="pill" href={profile.resume} target="_blank" rel="noopener noreferrer">
            View résumé <ArrowUpRight size={18} aria-hidden />
          </a>
        </header>
        <ul className={styles.timeline}>
          {job.highlights.map(([title, detail]) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ul>
      </section>
      <section id="education" aria-labelledby="education-title" tabIndex={-1}>
        <header>
          <h2 id="education-title">Education</h2>
        </header>
        <ol className={styles.timeline}>
          {education.map(([degree, school, period, detail]) => (
            <li key={school}>
              <div className={styles.period}>
                <GraduationCap size={20} aria-hidden /> {period}
              </div>
              <h3>{degree}</h3>
              <p className={styles.company}>{school}</p>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
