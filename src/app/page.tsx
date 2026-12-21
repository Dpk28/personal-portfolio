import { CopyEmail } from "@/components/CopyEmail";
import { Gallery } from "@/components/Gallery";
import { ProjectArt } from "@/components/ProjectArt";
import { HeroPortrait } from "@/components/HeroPortrait";
import { LocalTime } from "@/components/LocalTime";
import { Socials } from "@/components/Socials";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/Reveal";
import { SkillTile } from "@/components/SkillTile";
import Image from "next/image";
import { achievements, awards, roles } from "@/content/experience";
import { site } from "@/content/site";
import { skillGroups } from "@/content/skills";
import { earlier, projects } from "@/content/work";

function Heading({ id, index, title }: { id: string; index: string; title: string }) {
  return (
    <Reveal className="section-heading">
      <span aria-hidden="true">{"// "}{index}</span>
      <h2 id={id}>{title}</h2>
    </Reveal>
  );
}

function ResumeLink() {
  return (
    <a href={site.resume.href} download={site.resume.downloadName} className="button glass">
      Resume <Icon name="download" size={18} />
      <span className="sr-only">(Download PDF)</span>
    </a>
  );
}

function Hero() {
  const [first, last] = site.name.split(" ");
  return (
    <section id="home" aria-labelledby="hero-title" className="hero">
      <div className="shell hero-stage">
        <div className="intro">
          <a href="#contact" className="availability enter">
            <span aria-hidden="true" /> Available for work
          </a>
          <h1 id="hero-title" className="enter">
            {first} <span>{last}<i aria-hidden="true">.</i></span>
          </h1>
          <p className="role enter"><Icon name="terminal" />{site.role}</p>
          <p className="bio enter">{site.intro}</p>
          <div className="actions enter">
            <a href="#work" className="button primary">View work <Icon name="arrow" className="rotate-90" size={19} /></a>
            <ResumeLink />
          </div>
        </div>
        <HeroPortrait />
        <div className="hero-bottom enter">
          <Socials />
          <LocalTime />
        </div>
        <a href="#work" className="scroll-cue enter" aria-label="Scroll to selected work">
          <span aria-hidden="true" />Scroll
        </a>
      </div>
    </section>
  );
}

function Website({ url }: { url: string }) {
  return (
    <a href={url} className="website" target="_blank" rel="noreferrer">
      {new URL(url).hostname.replace(/^www\./, "")}
      <Icon name="diagonal" size={15} />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="section shell">
      <Heading id="work-title" index="01" title="Selected work" />
      <Gallery type="project" items={projects.map((project) => ({
        title: project.title,
        preview: (
          <>
            <ProjectArt art={project.art} />
            <div className="project-copy">
              <p className="project-tag">{project.tag}</p>
              <h3>{project.title}</h3>
              <p className="summary">{project.summary}</p>
              <Website url={project.url} />
            </div>
          </>
        ),
        detail: (
          <>
            <p className="project-tag">{project.tag}</p>
            <h3>{project.title}</h3>
            <p className="summary">{project.summary}</p>
            <p className="summary">{project.detail}</p>
            <p className="result">
              <strong>{project.metric.value}</strong>
              {project.metric.label}
            </p>
            <ul className="tags" aria-label="Technology stack">
              {project.stack.map((tool) => <li key={tool}>{tool}</li>)}
            </ul>
            <Website url={project.url} />
          </>
        ),
      }))} />
      <Reveal>
        <details className="earlier">
          <summary>Earlier projects <Icon name="plus" size={23} /></summary>
          <ul>
            {earlier.map((project) => (
              <li key={project.title}>
                <h3>{project.title}</h3>
                <p className="summary">{project.summary}</p>
                {project.url && <Website url={project.url} />}
              </li>
            ))}
          </ul>
        </details>
      </Reveal>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section shell">
      <Heading id="skills-title" index="02" title="Technical skills" />
      {skillGroups.map((group) => (
        <Reveal className="skill-group" key={group.title}>
          <h3>{group.title}</h3>
          <div>
            <ul>
              {group.skills.map((skill) => <SkillTile key={skill.name} skill={skill} />)}
            </ul>
            {group.specialties && (
              <ul className="specialties">
                {group.specialties.map((name) => <li key={name}>{name}</li>)}
              </ul>
            )}
          </div>
        </Reveal>
      ))}
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section shell">
      <Heading id="experience-title" index="03" title="Experience" />
      <div className="career">
        <div className="background">
          <Reveal>
            <p>{site.about}</p>
            <dl>
              {site.stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.label}</dt>
                  <dd>{s.value}</dd>
                </div>
              ))}
            </dl>
            <ResumeLink />
          </Reveal>
        </div>
        <ol className="timeline">
          {roles.map((role) => (
            <li key={role.org}>
              <Reveal>
                <p className="period">{role.period}</p>
                <h3>
                  <a href={role.url} target="_blank" rel="noreferrer">
                    {role.org} <Icon name="diagonal" size={19} />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </h3>
                <p className="job">{role.title}</p>
                <p className="summary">{role.summary}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Recognition() {
  return (
    <section id="achievements" aria-labelledby="awards-title" className="section shell">
      <Heading id="awards-title" index="04" title="Awards & recognition" />
      <Gallery type="award" items={achievements.map((award) => ({
        title: award.title,
        preview: (
          <>
            <Image src={award.src} alt="" width={award.width} height={award.height}
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 90vw" />
            <h3>{award.title}</h3>
          </>
        ),
        detail: (
          <>
            <Image src={award.src} alt={award.title} width={award.width} height={award.height}
              sizes="(min-width: 960px) 920px, 92vw" />
            <h3>{award.title}</h3>
            <p className="summary">{award.detail}</p>
          </>
        ),
      }))} />
      <Reveal>
        <ul className="recognition">
          {awards.map((award) => <li key={award}>{award}</li>)}
        </ul>
      </Reveal>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <Reveal className="shell">
        <p className="availability"><span aria-hidden="true" />{site.availability}</p>
        <h2 id="contact-title">Let’s talk<span>.</span></h2>
        <div className="email-row">
          <a href={`mailto:${site.links.email}`}>{site.links.email}</a>
          <CopyEmail />
        </div>
        <div className="contact-actions">
          <Socials />
          <ResumeLink />
        </div>
      </Reveal>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <Skills />
      <Experience />
      <Recognition />
      <Contact />
    </>
  );
}
