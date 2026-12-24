import { FiMail, FiGithub, FiLinkedin, FiFileText } from "react-icons/fi";
import Header from "@/components/Header";
import ToolsMarquee from "@/components/ToolsMarquee";
import { EntryHead, Rich } from "@/components/Entry";
import { profile, experience, projects } from "@/data/content";

export default function Home() {
  const links = [
    { href: `mailto:${profile.email}`, label: "Email", Icon: FiMail },
    { href: profile.github, label: "GitHub", Icon: FiGithub },
    { href: profile.linkedin, label: "LinkedIn", Icon: FiLinkedin },
    { href: profile.resume, label: "Résumé", Icon: FiFileText },
  ];
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero" id="intro">
          <h1>{profile.name}</h1>
          <p className="subtitle">{profile.tagline}</p>
          <div className="links">
            {links.map(({ href, label, Icon }) => (
              <a key={label} href={href} aria-label={label} title={label}>
                <Icon />
              </a>
            ))}
          </div>
        </section>

        <section id="about">
          <h2>Hi, I&apos;m {profile.firstName}</h2>
          <div className="box about">
            {profile.about.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
          <a className="view-all" href="/about">
            Read more →
          </a>
        </section>

        <section id="tools">
          <ToolsMarquee />
        </section>

        <section id="experience">
          <h2>Experience</h2>
          <div className="stack">
            {experience.map((e) => (
              <article className="box" key={e.role + e.org}>
                <EntryHead
                  title={e.role}
                  sub={e.org}
                  when={e.when}
                  logo={e.logo}
                />
                <ul>
                  {e.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.slice(0, 4).map((p) => {
              const content = (
                <>
                  <EntryHead title={p.title} sub={p.when} logo={p.logo} />
                  <p>{p.description}</p>
                  <div className="pills">
                    {p.tech.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </>
              );

              return p.href ? (
                <a
                  className="box card"
                  key={p.title}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content}
                </a>
              ) : (
                <article className="box card" key={p.title}>
                  {content}
                </article>
              );
            })}
          </div>
          <a className="view-all" href="/projects">
            More →
          </a>
        </section>

        <footer>
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </>
  );
}
