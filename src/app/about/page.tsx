import { Biography, Accordion } from "@/components/interaction";
import { Contact, Lead, Services, More } from "@/components/sections";
import { profile, job, education, skills } from "@/content";

export const metadata = {
  title: "About",
  description: profile.bio,
};

export default function About() {
  return (
    <>
      <Biography>
        <section>
          <Lead main title="About me" text={profile.name + " · " + profile.title} />
          <p>
            I have two years of experience building backend services, real-time systems and
            cross-platform applications. My work ranges from designing data models to deploying on AWS
            and releasing apps on Google Play and the App Store.
          </p>
          <p>
            I work with Node.js, Express, JavaScript, Dart, Flutter, MongoDB and PostgreSQL. I also have
            working knowledge of Go, TypeScript, Python and React.
          </p>
          <div className="actions">
            <a className="pill" href="/mohammed-arshad-kk-resume.pdf" target="_blank" rel="noreferrer">
              View résumé ↗
            </a>
          </div>
        </section>
        <section>
          <Lead title="Experience" />
          <div className="role">
            <h3>{job.title}</h3>
            <p>
              {job.company} · {job.period}
            </p>
            <p>{job.focus}</p>
          </div>
          <p>
            I built the EAMS payroll platform and valet parking system, worked on PROTM’s backend and
            Flutter app, and customized Mattermost for team communication.
          </p>
          <p>My client projects include {job.clients}.</p>
          <div className="actions">
            <More href="/projects">Explore projects</More>
          </div>
        </section>
        <section>
          <Services />
        </section>
        <section>
          <Lead title="Education" />
          {education.map(([degree, school, period, detail]) => (
            <div key={school} className="role">
              <h3>{degree}</h3>
              <p>
                {school} · {period}
              </p>
              <p>{detail}</p>
            </div>
          ))}
        </section>
      </Biography>
      <section className="frame block faq">
        <Lead title="Technical skills" />
        <Accordion rows={skills} />
      </section>
      <Contact />
    </>
  );
}
