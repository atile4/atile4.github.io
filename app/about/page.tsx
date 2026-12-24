import Header from "@/components/Header";
import { Rich } from "@/components/Entry";
import { profile } from "@/data/content";

export default function AboutPage() {
  return (
    <>
      <Header />
      <main>
        <section className="page-section" id="about">
          <div className="box about">
            {profile.extendedAbout.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </div>
        </section>
        <footer>
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </main>
    </>
  );
}
