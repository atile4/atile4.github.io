import Header from "@/components/Header";
import { EntryHead } from "@/components/Entry";
import { profile, projects } from "@/data/content";

export default function ProjectsPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-section" id="projects">
          <h2>Projects</h2>
          <div className="grid">
            {projects.map((p) => {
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
        </section>
        <footer>
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </>
  );
}
